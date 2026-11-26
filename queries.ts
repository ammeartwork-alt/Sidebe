import { desc, eq, count, inArray } from "drizzle-orm";
import { db } from "@/db";
import { users, tracks, likes, follows, type Track, type User } from "@/db/schema";

export type FeedItem = {
  track: Track;
  user: User;
  likeCount: number;
  likers: { id: number; name: string; handle: string }[];
  likedByMe: boolean;
};

export async function getFeed(currentUserId?: number): Promise<FeedItem[]> {
  const rows = await db
    .select({ track: tracks, user: users })
    .from(tracks)
    .innerJoin(users, eq(tracks.userId, users.id))
    .orderBy(desc(tracks.createdAt), desc(tracks.id))
    .limit(60);

  if (rows.length === 0) return [];

  const trackIds = rows.map((r) => r.track.id);
  const countRows = await db
    .select({ trackId: likes.trackId, n: count() })
    .from(likes)
    .where(inArray(likes.trackId, trackIds))
    .groupBy(likes.trackId);
  const countMap = new Map(countRows.map((c) => [c.trackId, c.n]));

  const likerRows = await db
    .select({ trackId: likes.trackId, id: users.id, name: users.name, handle: users.handle })
    .from(likes)
    .innerJoin(users, eq(likes.userId, users.id))
    .where(inArray(likes.trackId, trackIds))
    .orderBy(likes.createdAt)
    .limit(120);

  const likedSet = new Set<number>();
  if (currentUserId) {
    const mine = await db
      .select({ trackId: likes.trackId })
      .from(likes)
      .where(eq(likes.userId, currentUserId));
    for (const m of mine) likedSet.add(m.trackId);
  }

  const likersByTrack = new Map<number, { id: number; name: string; handle: string }[]>();
  for (const l of likerRows) {
    const list = likersByTrack.get(l.trackId) ?? [];
    if (list.length < 4) list.push({ id: l.id, name: l.name, handle: l.handle });
    likersByTrack.set(l.trackId, list);
  }

  return rows.map(({ track, user }) => ({
    track,
    user,
    likeCount: countMap.get(track.id) ?? 0,
    likers: likersByTrack.get(track.id) ?? [],
    likedByMe: likedSet.has(track.id),
  }));
}

export type MemberProfile = {
  user: User;
  trackCount: number;
  followerCount: number;
  followingCount: number;
};

export async function getMembers(): Promise<MemberProfile[]> {
  const all = await db.select().from(users).orderBy(users.createdAt);
  if (all.length === 0) return [];
  const ids = all.map((u) => u.id);

  const trackCounts = await db
    .select({ userId: tracks.userId, n: count() })
    .from(tracks)
    .where(inArray(tracks.userId, ids))
    .groupBy(tracks.userId);
  const followerCounts = await db
    .select({ id: follows.followingId, n: count() })
    .from(follows)
    .where(inArray(follows.followingId, ids))
    .groupBy(follows.followingId);
  const followingCounts = await db
    .select({ id: follows.followerId, n: count() })
    .from(follows)
    .where(inArray(follows.followerId, ids))
    .groupBy(follows.followerId);

  const tMap = new Map(trackCounts.map((c) => [c.userId, c.n]));
  const fMap = new Map(followerCounts.map((c) => [c.id, c.n]));
  const gMap = new Map(followingCounts.map((c) => [c.id, c.n]));

  return all.map((user) => ({
    user,
    trackCount: tMap.get(user.id) ?? 0,
    followerCount: fMap.get(user.id) ?? 0,
    followingCount: gMap.get(user.id) ?? 0,
  }));
}

export async function getProfile(
  handle: string,
  currentUserId?: number
): Promise<
  | (MemberProfile & {
      isFollowing: boolean;
      posted: FeedItem[];
      liked: FeedItem[];
    })
  | null
> {
  const found = await db.select().from(users).where(eq(users.handle, handle)).limit(1);
  const user = found[0];
  if (!user) return null;

  const members = await getMembers();
  const base = members.find((m) => m.user.id === user.id)!;

  let isFollowing = false;
  if (currentUserId && currentUserId !== user.id) {
    const rows = await db
      .select()
      .from(follows)
      .where(eq(follows.followerId, currentUserId));
    isFollowing = rows.some((f) => f.followingId === user.id);
  }

  const feed = await getFeed(currentUserId);
  const posted = feed.filter((f) => f.track.userId === user.id);
  const likedIds = await db
    .select({ trackId: likes.trackId })
    .from(likes)
    .where(eq(likes.userId, user.id));
  const likedSet = new Set(likedIds.map((l) => l.trackId));
  const liked = feed.filter((f) => likedSet.has(f.track.id));

  return { ...base, isFollowing, posted, liked };
}
