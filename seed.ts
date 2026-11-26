import { randomBytes } from "crypto";
import { db } from "@/db";
import { users, tracks, likes, follows } from "@/db/schema";
import { hashPassword } from "@/lib/auth";

type SeedTrack = {
  handle: string;
  title: string;
  artist: string;
  album: string;
  mood: string;
  note: string;
  cover?: string;
  link?: string;
};

const demoUsers = [
  {
    email: "mira@sideb.fm",
    name: "Mira Solano",
    handle: "mira",
    city: "Toronto",
    bio: "Night drives, synth pads, and anything that sounds like rain on a windscreen. I keep a mixtape for every season and refuse to share the winter one.",
  },
  {
    email: "devon@sideb.fm",
    name: "Devon Okafor",
    handle: "devon",
    city: "Lagos → Berlin",
    bio: "Bass first. If the low end is wrong nothing else matters. Funk records, broken drum machines, and long walks to the U-Bahn.",
  },
  {
    email: "june@sideb.fm",
    name: "June Park",
    handle: "june",
    city: "Seoul",
    bio: "Soft launches and softer choruses. I cry at bridge sections and I'm not apologising for it any more.",
  },
  {
    email: "casper@sideb.fm",
    name: "Casper Lind",
    handle: "casper",
    city: "Malmö",
    bio: "Ex-radio librarian. Collects 7-inches and bad opinions. Ask me about the time the station played the wrong master live on air.",
  },
  {
    email: "noor@sideb.fm",
    name: "Noor Haddad",
    handle: "noor",
    city: "Beirut",
    bio: "Music journalist. I write about the songs other people skip. Send me your deep cut and a paragraph about why.",
  },
] as const;

const demoTracks: SeedTrack[] = [
  {
    handle: "mira",
    title: "Nightcall",
    artist: "Kavinsky",
    album: "OutRun",
    mood: "night drive",
    cover: "images/cover-nightcall.jpg",
    link: "https://www.youtube.com/results?search_query=Kavinsky+Nightcall",
    note: "The vocoder hook arrives before the drums do and the whole car interior turns into a film set. I have never once managed to play this at a normal volume.",
  },
  {
    handle: "devon",
    title: "Redbone",
    artist: "Childish Gambino",
    album: "Awaken, My Love!",
    mood: "slow burn",
    cover: "images/cover-redbone.jpg",
    link: "https://www.youtube.com/results?search_query=Childish+Gambino+Redbone",
    note: "That bassline walks into the room ten seconds before anything else happens. The whole track is a held breath and then the drop is the exhale.",
  },
  {
    handle: "june",
    title: "Dreams",
    artist: "Fleetwood Mac",
    album: "Rumours",
    mood: "golden hour",
    cover: "images/cover-dreams.jpg",
    link: "https://www.youtube.com/results?search_query=Fleetwood+Mac+Dreams",
    note: "Two chords and a drum beat that sounds like a heartbeat through a wall. Stevie wrote it in ten minutes and it has outlived every argument in that studio.",
  },
  {
    handle: "casper",
    title: "Time",
    artist: "Pink Floyd",
    album: "The Dark Side of the Moon",
    mood: "wide awake",
    link: "https://www.youtube.com/results?search_query=Pink+Floyd+Time",
    note: "The alarm clocks feel like a gimmick until the guitar enters, and then it isn't a gimmick any more, it's a warning. Four minutes of outro and I never want it to stop.",
  },
  {
    handle: "noor",
    title: "Nikes",
    artist: "Frank Ocean",
    album: "Blonde",
    mood: "float",
    link: "https://www.youtube.com/results?search_query=Frank+Ocean+Nikes",
    note: "Two voices pitched up and down like a tape being rewound. It sounds exactly like the moment right before you decide something you can't take back.",
  },
  {
    handle: "devon",
    title: "Electric Feel",
    artist: "MGMT",
    album: "Oracular Spectacular",
    mood: "disco panic",
    link: "https://www.youtube.com/results?search_query=MGMT+Electric+Feel",
    note: "The guitar riff is a filter sweep pretending to be a riff. Put it on at 2am and the kitchen becomes a warehouse.",
  },
  {
    handle: "mira",
    title: "Mystery of Love",
    artist: "Sufjan Stevens",
    album: "Call Me By Your Name",
    mood: "ache",
    link: "https://www.youtube.com/results?search_query=Sufjan+Stevens+Mystery+of+Love",
    note: "Written for a film about a summer that had to end. The strings arrive like someone opening a door quietly so they don't wake you.",
  },
  {
    handle: "june",
    title: "Take On Me",
    artist: "a-ha",
    album: "Hunting High and Low",
    mood: "euphoria",
    link: "https://www.youtube.com/results?search_query=a-ha+Take+On+Me",
    note: "Everyone knows the high note. Nobody talks about the twelve seconds of synth before it that do all the actual work.",
  },
  {
    handle: "casper",
    title: "Intro",
    artist: "The xx",
    album: "xx",
    mood: "hush",
    link: "https://www.youtube.com/results?search_query=The+xx+Intro",
    note: "Two guitar lines not quite touching for three minutes. It's the sound of standing next to someone you haven't spoken to yet.",
  },
  {
    handle: "noor",
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    mood: "neon",
    link: "https://www.youtube.com/results?search_query=M83+Midnight+City",
    note: "That saxophone at the end should be ridiculous and instead it's the most sincere thing on the record. Windows down, every time.",
  },
  {
    handle: "devon",
    title: "Nightcall",
    artist: "Kavinsky",
    album: "OutRun",
    mood: "repeat",
    link: "https://www.youtube.com/results?search_query=Kavinsky+Nightcall",
    note: "Yes, again. A good song deserves a second entry from a different person at a different hour of the night.",
  },
];

let seedPromise: Promise<void> | null = null;

async function runSeed() {
  const existing = await db.select({ id: users.id }).from(users).limit(1);
  if (existing.length > 0) return;

  // Demo listeners are display-only: give each of them a throwaway password
  // nobody (including us) knows, so a public deployment has no shared login.
  const inserted = await db
    .insert(users)
    .values(
      demoUsers.map((u) => ({
        ...u,
        passwordHash: hashPassword(randomBytes(24).toString("hex")),
      }))
    )
    .returning({ id: users.id, handle: users.handle });

  const idByHandle = new Map(inserted.map((u) => [u.handle, u.id]));

  await db.insert(tracks).values(
    demoTracks.map((t) => ({
      userId: idByHandle.get(t.handle)!,
      title: t.title,
      artist: t.artist,
      album: t.album ?? "",
      mood: t.mood,
      note: t.note,
      cover: t.cover ?? "",
      link: t.link ?? "",
    }))
  );

  const trackRows = await db
    .select({ id: tracks.id, userId: tracks.userId, artist: tracks.artist })
    .from(tracks);

  const likeValues: { userId: number; trackId: number }[] = [];
  for (const track of trackRows) {
    for (const user of inserted) {
      // deterministic pseudo-random likes so the feed looks lived-in
      if ((track.id * 7 + user.id * 13) % 5 < 3 && user.id !== track.userId) {
        likeValues.push({ userId: user.id, trackId: track.id });
      }
    }
  }
  if (likeValues.length) await db.insert(likes).values(likeValues);

  const followPairs: [string, string][] = [
    ["mira", "devon"],
    ["mira", "june"],
    ["devon", "mira"],
    ["devon", "casper"],
    ["june", "noor"],
    ["june", "mira"],
    ["casper", "devon"],
    ["casper", "noor"],
    ["noor", "mira"],
    ["noor", "june"],
    ["noor", "casper"],
    ["june", "devon"],
  ];
  await db.insert(follows).values(
    followPairs.map(([a, b]) => ({
      followerId: idByHandle.get(a)!,
      followingId: idByHandle.get(b)!,
    }))
  );
}

/**
 * Seeding is a convenience, never a dependency. If it fails we log and move on
 * so a database hiccup cannot blank every page on the site.
 */
export function ensureSeed(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed().catch((err) => {
      seedPromise = null;
      console.error("[seed] skipped:", err instanceof Error ? err.message : err);
    });
  }
  return seedPromise;
}
