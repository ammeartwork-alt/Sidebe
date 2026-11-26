import { floatingQuotes } from "@/lib/quotes";
import { asset } from "@/lib/img";

export function QuoteCard({
  quote,
  className = "",
  priority = false,
}: {
  quote: (typeof floatingQuotes)[number];
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure
      className={`absolute overflow-hidden border-[1.5px] border-ink shadow-[5px_5px_0_rgba(22,19,15,0.85)] ${className}`}
      style={{ transform: `rotate(${quote.tilt}deg)` }}
    >
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(quote.art)}
          alt=""
          aria-hidden="true"
          loading={priority ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover opacity-95"
        />
        <div className="absolute inset-0 bg-paper/55" />
        <div className="relative p-3 sm:p-4">
          <p className="voice text-[clamp(1rem,2.6vw,1.4rem)] text-ink drop-shadow-[0_1px_0_rgba(251,247,239,0.9)]">
            “{quote.text}”
          </p>
          <figcaption className="label mt-2 text-ink/80">— {quote.author}</figcaption>
        </div>
      </div>
    </figure>
  );
}

export default function FloatingQuotes() {
  return (
    <div aria-hidden="false" className="pointer-events-none absolute inset-0 z-20">
      {floatingQuotes.map((q, i) => (
        <div
          key={`${q.author}-${i}`}
          className={`pointer-events-auto absolute ${q.position} ${q.floatClass}`}
        >
          <QuoteCard quote={q} priority={i < 2} />
        </div>
      ))}
    </div>
  );
}
