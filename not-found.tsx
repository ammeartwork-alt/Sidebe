import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-2xl flex-col justify-center px-4 py-16 md:px-10">
      <p className="label text-riso">404 · not in the crate</p>
      <h1 className="display overprint mt-3 text-[clamp(2.6rem,10vw,6.5rem)]">
        Nothing here
      </h1>
      <p className="voice mt-4 text-[clamp(1.1rem,2.4vw,1.5rem)] text-ink/85">
        That page, profile or track is not filed in this collection. It may have
        been removed, or the link is a typo.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/" className="btn">
          Back to the feed
        </Link>
        <Link href="/discover" className="btn btn-ghost">
          Browse listeners
        </Link>
      </div>
    </section>
  );
}
