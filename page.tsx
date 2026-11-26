import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { count } from "drizzle-orm";
import { db } from "@/db";
import { tracks, users, likes } from "@/db/schema";
import { getCurrentUser, isOwner } from "@/lib/auth";
import { ensureSeed } from "@/lib/seed";
import { getFeed, getMembers } from "@/lib/queries";
import { lyricTicker, wallQuotes } from "@/lib/quotes";
import FloatingQuotes, { QuoteCard } from "@/components/FloatingQuotes";
import TrackCard from "@/components/TrackCard";
import Reveal from "@/components/Reveal";
import Avatar from "@/components/Avatar";
import Footer from "@/components/Footer";

function Vinyl() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="#16130f" />
      {[86, 74, 62, 50, 38].map((r) => (
        <circle
          key={r}
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke="#f2ece1"
          strokeWidth="0.6"
          opacity="0.35"
        />
      ))}
      <path d="M100 4 A96 96 0 0 1 196 100" stroke="#ff4a17" strokeWidth="4" fill="none" />
      <circle cx="100" cy="100" r="30" fill="#ff4a17" />
      <circle cx="100" cy="100" r="24" fill="none" stroke="#16130f" strokeWidth="1" />
      <circle cx="100" cy="100" r="5" fill="#f2ece1" />
    </svg>
  );
}

const steps = [
  {
    n: "01",
    head: "Sign in with your email",
    body: "The same address you use everywhere else. No social buttons, no phone numbers — it works identically on Android, iPhone and desktop.",
  },
  {
    n: "02",
    head: "Post the song that made you",
    body: "Title, artist, a link, and one honest paragraph about what it does to you. The paragraph is the whole point.",
  },
  {
    n: "03",
    head: "Read everyone else's reasons",
    body: "Follow the ears you trust, like the ones that get it, and watch the feed fill up with things you have never heard before.",
  },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ mood?: string }>;
}) {
  await ensureSeed();
  const { mood } = await searchParams;
  const viewer = await getCurrentUser();
  const feed = await getFeed(viewer?.id);
  const members = await getMembers();

  const viewerIsOwner = isOwner(viewer);
  const moods = [...new Set(feed.map((f) => f.track.mood).filter(Boolean))];
  const activeMood = mood && moods.includes(mood) ? mood : "";
  const visible = activeMood
    ? feed.filter((f) => f.track.mood === activeMood)
    : feed;

  const [trackTotal] = await db.select({ n: count() }).from(tracks);
  const [userTotal] = await db.select({ n: count() }).from(users);
  const [likeTotal] = await db.select({ n: count() }).from(likes);

  const ticker = [...lyricTicker, ...lyricTicker];

  return (
    <>
      {/* ————————————————— hero ————————————————— */}
      <section className="relative border-b-[1.5px] border-ink">
        <div className="relative mx-auto grid max-w-[1500px] md:grid-cols-12">
          <div className="relative order-1 h-[34svh] min-h-[230px] overflow-hidden border-b-[1.5px] border-ink md:order-2 md:col-span-5 md:h-auto md:min-h-[80svh] md:border-b-0 md:border-l-[1.5px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-records.jpg"
              alt="Records, cassettes and zines spread across a desk"
              className="absolute inset-0 h-full w-full object-cover mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-paper/55 via-transparent to-paper/75 md:bg-gradient-to-r md:from-paper/45 md:via-transparent md:to-paper/35" />
            <div className="absolute -bottom-12 -left-12 w-40 md:-bottom-16 md:-left-16 md:w-60">
              <div className="spin-record">
                <Vinyl />
              </div>
            </div>
          </div>

          <div className="relative z-30 order-2 flex flex-col justify-center px-4 py-10 md:order-1 md:col-span-7 md:px-10 md:pb-44 md:pt-40">
            <p className="label text-riso">
              Est. MMXXVI · a public listening room
            </p>
            <h1 className="display overprint mt-4 text-[clamp(3rem,11.5vw,9rem)]">
              What are you
              <br />
              <span className="text-riso">listening</span> to?
            </h1>
            <p className="voice mt-5 max-w-2xl text-[clamp(1.15rem,2.4vw,1.7rem)] text-ink/85">
              SIDEB is where song lovers say it out loud — the tracks that
              shaped them, and the reasons behind them. Every entry is written
              by a person, not an algorithm.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {viewer ? (
                <Link href="/discover" className="btn">
                  Find your people <ArrowRight size={15} />
                </Link>
              ) : (
                <Link href="/signup" className="btn">
                  Join with your email <ArrowRight size={15} />
                </Link>
              )}
              <Link href="#feed" className="btn btn-ghost">
                Read the feed
              </Link>
              {!viewer && (
                <Link
                  href="/login"
                  className="label text-blue underline underline-offset-4"
                >
                  I already have an account
                </Link>
              )}
            </div>

            <dl className="mt-9 flex flex-wrap gap-x-9 gap-y-4 border-t-[1.5px] border-dashed border-ink/40 pt-5">
              {[
                [trackTotal?.n ?? 0, "tracks posted"],
                [userTotal?.n ?? 0, "listeners"],
                [likeTotal?.n ?? 0, "likes given"],
              ].map(([value, label]) => (
                <div key={String(label)}>
                  <dt className="display text-[clamp(1.8rem,4vw,2.6rem)] tabular-nums text-blue">
                    {value}
                  </dt>
                  <dd className="label text-greige">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <FloatingQuotes />
      </section>

      {/* ————————————————— lyric ticker ————————————————— */}
      <div className="overflow-hidden border-b-[1.5px] border-ink bg-ink py-3 text-paper">
        <div className="marquee-track flex w-max">
          {ticker.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="display flex items-center gap-6 px-6 text-xl whitespace-nowrap sm:text-2xl"
            >
              {t} <span className="text-riso">✳</span>
            </span>
          ))}
        </div>
      </div>

      {/* ————————————————— how it works ————————————————— */}
      <section className="mx-auto max-w-[1500px] px-4 py-12 md:px-10 md:py-16">
        <Reveal>
          <p className="label text-riso">How the room works</p>
          <div className="mt-4 border-t-[1.5px] border-ink">
            {steps.map((s) => (
              <div
                key={s.n}
                className="grid grid-cols-1 gap-2 border-b-[1.5px] border-ink py-6 md:grid-cols-12 md:gap-8"
              >
                <span className="display text-[clamp(2.2rem,5vw,3.6rem)] text-riso md:col-span-2">
                  {s.n}
                </span>
                <h2 className="display text-[clamp(1.5rem,3.4vw,2.4rem)] md:col-span-4">
                  {s.head}
                </h2>
                <p className="max-w-2xl text-[0.975rem] leading-relaxed text-ink/75 md:col-span-6">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ————————————————— feed ————————————————— */}
      <section
        id="feed"
        className="mx-auto max-w-[1500px] scroll-mt-20 px-4 pb-16 md:px-10"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-ink pb-4">
          <div>
            <p className="label text-blue">Live from the floor</p>
            <h2 className="display text-[clamp(2.4rem,6vw,4.5rem)]">
              The feed
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/70">
            Newest first. Every note below was written by the person who posted
            it — read them like liner notes.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="label mr-1 text-greige">Filter by mood</span>
          <Link
            href="/"
            className={`label border-[1.5px] border-ink px-3 py-2 ${
              activeMood ? "bg-paper-2 text-ink" : "bg-ink text-paper"
            }`}
          >
            All · {feed.length}
          </Link>
          {moods.map((m) => (
            <Link
              key={m}
              href={`/?mood=${encodeURIComponent(m)}`}
              className={`label border-[1.5px] border-ink px-3 py-2 transition-colors ${
                activeMood === m
                  ? "bg-riso text-paper"
                  : "bg-paper-2 text-ink hover:bg-riso hover:text-paper"
              }`}
            >
              {m}
            </Link>
          ))}
        </div>

        <div className="mt-7 grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            {visible.length === 0 && (
              <div className="card p-8 text-center">
                <p className="display text-3xl">Nothing in that mood</p>
                <p className="mt-2 text-ink/70">
                  No one has posted a “{activeMood}” track yet.
                </p>
                <Link href="/" className="btn mt-5">
                  Clear the filter
                </Link>
              </div>
            )}
            {visible.map((item, i) => (
              <Reveal key={item.track.id} delay={Math.min(i * 60, 300)}>
                <TrackCard
                  item={item}
                  loggedIn={Boolean(viewer)}
                  canDelete={Boolean(
                    viewer && (viewerIsOwner || item.track.userId === viewer.id)
                  )}
                />
              </Reveal>
            ))}
          </div>

          <aside className="space-y-6 self-start lg:col-span-4 lg:sticky lg:top-24">
            <Reveal delay={80}>
              <div className="card-flat bg-ink p-5 text-paper">
                <p className="label text-riso">Most played in the room</p>
                <ul className="mt-4 space-y-3">
                  {members.slice(0, 5).map((m) => (
                    <li key={m.user.id}>
                      <Link
                        href={`/u/${m.user.handle}`}
                        className="group flex items-center gap-3"
                      >
                        <Avatar name={m.user.name} size={34} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold group-hover:text-riso">
                            {m.user.name}
                          </span>
                          <span className="label text-paper/60">
                            @{m.user.handle}
                          </span>
                        </span>
                        <span className="display text-xl tabular-nums text-riso">
                          {m.trackCount}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/discover"
                  className="label mt-5 inline-flex items-center gap-1 text-paper underline underline-offset-4 hover:text-riso"
                >
                  All listeners <ArrowRight size={13} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="relative overflow-hidden border-[1.5px] border-ink bg-paper-2 p-5 shadow-[5px_5px_0_#16130f]">
                <p className="label text-blue">On the wall</p>
                <p className="voice mt-3 text-[1.35rem]">
                  “{wallQuotes[0].text}”
                </p>
                <p className="label mt-3 text-greige">— {wallQuotes[0].author}</p>
                <Link
                  href="/quotes"
                  className="label mt-4 inline-flex items-center gap-1 text-riso underline underline-offset-4"
                >
                  The quote wall <ArrowRight size={13} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="card p-5">
                <p className="label text-riso">Post something</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  One song, one paragraph. That is the entire format — and it is
                  why the feed reads like a letter from a friend.
                </p>
                <Link
                  href={viewer ? "/discover" : "/signup"}
                  className="btn mt-4 w-full"
                >
                  <Plus size={15} />{" "}
                  {viewer ? "Find more listeners" : "Create your profile"}
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <Footer />
    </>
  );
}
