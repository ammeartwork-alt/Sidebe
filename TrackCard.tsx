import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FeedItem } from "@/lib/queries";
import { timeAgo } from "@/lib/format";
import { asset } from "@/lib/img";
import Avatar from "@/components/Avatar";
import LikeButton from "@/components/LikeButton";
import { DeleteTrackButton } from "@/components/AdminControls";
import { CoverImage } from "@/components/ProceduralCover";

export default function TrackCard({
  item,
  loggedIn,
  showAuthor = true,
  canDelete = false,
}: {
  item: FeedItem;
  loggedIn: boolean;
  showAuthor?: boolean;
  canDelete?: boolean;
}) {
  const { track, user } = item;

  return (
    <article className="card relative p-4 sm:p-5">
      <div className="flex gap-4">
        <div className="w-[92px] shrink-0 sm:w-[124px]">
          <CoverImage
            cover={track.cover}
            title={track.title}
            className="aspect-square w-full"
          />
          {track.link && (
            <a
              href={track.link}
              target="_blank"
              rel="noopener noreferrer"
              className="label mt-2 flex items-center gap-1 text-blue underline decoration-dotted underline-offset-4 hover:text-riso"
            >
              Listen <ArrowUpRight size={13} />
            </a>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {showAuthor && (
              <Link
                href={`/u/${user.handle}`}
                className="group flex items-center gap-2"
              >
                <Avatar name={user.name} size={26} />
                <span className="text-sm font-semibold group-hover:text-riso">
                  {user.name}
                </span>
                <span className="label text-greige">@{user.handle}</span>
              </Link>
            )}
            <span className="label ml-auto text-greige">
              {timeAgo(track.createdAt)}
            </span>
          </div>

          <h3 className="display mt-2 text-[clamp(1.5rem,4vw,2.15rem)] break-words">
            {track.title}
          </h3>
          <p className="label mt-1 text-blue">
            {track.artist}
            {track.album ? <span className="text-greige"> — {track.album}</span> : null}
          </p>

          {track.note && (
            <p className="voice mt-3 border-l-[3px] border-riso pl-3 text-[1.0625rem] text-ink/90 sm:text-lg">
              “{track.note}”
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <LikeButton
              trackId={track.id}
              initialLiked={item.likedByMe}
              initialCount={item.likeCount}
              loggedIn={loggedIn}
            />
            {track.mood && (
              <span className="label border-[1.5px] border-ink bg-paper-2 px-2.5 py-1.5">
                {track.mood}
              </span>
            )}
            {item.likers.length > 0 && (
              <span className="flex items-center gap-2">
                <span className="flex -space-x-2">
                  {item.likers.map((l) => (
                    <Avatar
                      key={l.id}
                      name={l.name}
                      size={24}
                      className="ring-1 ring-ink"
                    />
                  ))}
                </span>
                <span className="text-xs text-greige">
                  {item.likers[0].name.split(" ")[0]}
                  {item.likers.length > 1 ? " + more" : ""}
                </span>
              </span>
            )}
            {canDelete && (
              <span className="ml-auto">
                <DeleteTrackButton trackId={track.id} label="Remove" />
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
