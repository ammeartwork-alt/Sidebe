"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[ui] route error:", error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[70svh] max-w-2xl flex-col justify-center px-4 py-16 md:px-10">
      <p className="label text-riso">Side B is stuck</p>
      <h1 className="display overprint mt-3 text-[clamp(2.6rem,9vw,6rem)]">
        That skipped
      </h1>
      <p className="voice mt-4 text-[clamp(1.1rem,2.4vw,1.5rem)] text-ink/85">
        Something went wrong loading this part of the room. It is usually
        momentary — try again, and if it keeps happening the database may be
        waking up.
      </p>
      {error.digest && (
        <p className="label mt-4 text-greige">Reference: {error.digest}</p>
      )}
      <div className="mt-7 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn">
          <RotateCcw size={15} /> Try again
        </button>
        <Link href="/" className="btn btn-ghost">
          Back to the feed
        </Link>
      </div>
    </section>
  );
}
