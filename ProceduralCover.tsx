import { asset } from "@/lib/img";

const palettes: [string, string, string][] = [
  ["#ff4a17", "#f2ece1", "#16130f"],
  ["#1e3fd8", "#f2ece1", "#f2ece1"],
  ["#ff3d9a", "#f2ece1", "#16130f"],
  ["#16130f", "#ff4a17", "#f2ece1"],
  ["#1e3fd8", "#ff4a17", "#f2ece1"],
];

function hash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Deterministic riso-style sleeve art for tracks without an uploaded cover. */
export default function ProceduralCover({
  seed,
  title,
}: {
  seed: string;
  title: string;
}) {
  const h = hash(seed);
  const [bg, ink, fg] = palettes[h % palettes.length];
  const variant = h % 3;
  const initial = (title.trim()[0] ?? "S").toUpperCase();
  const dot = 2 + (h % 3);
  const rotate = ((h % 14) - 7) * 2;

  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={`${title} cover art`}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id={`ht-${h}`}
          width={dot * 2}
          height={dot * 2}
          patternUnits="userSpaceOnUse"
        >
          <circle cx={dot} cy={dot} r={dot * 0.62} fill={ink} opacity="0.75" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={bg} />
      {variant === 0 && (
        <>
          <circle cx="50" cy="54" r="34" fill={`url(#ht-${h})`} />
          <circle cx="50" cy="54" r="14" fill={fg} opacity="0.92" />
          <circle cx="50" cy="54" r="4" fill={bg} />
        </>
      )}
      {variant === 1 && (
        <>
          <g transform={`rotate(${rotate} 50 50)`}>
            <rect x="14" y="30" width="72" height="40" fill={`url(#ht-${h})`} />
            <rect x="14" y="34" width="72" height="6" fill={fg} opacity="0.9" />
          </g>
        </>
      )}
      {variant === 2 && (
        <>
          <path d="M0 100 L100 0 L100 100 Z" fill={`url(#ht-${h})`} />
          <path d="M0 0 L100 0 L0 100 Z" fill={fg} opacity="0.35" />
        </>
      )}
      <text
        x="50"
        y="50"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="var(--font-anton), Impact, sans-serif"
        fontSize="46"
        fill={fg}
        opacity="0.95"
        transform={variant === 1 ? `rotate(${rotate} 50 50)` : undefined}
      >
        {initial}
      </text>
      <rect
        x="0.75"
        y="0.75"
        width="98.5"
        height="98.5"
        fill="none"
        stroke="#16130f"
        strokeWidth="1.5"
        opacity="0.5"
      />
    </svg>
  );
}

export function CoverImage({
  cover,
  title,
  className = "",
}: {
  cover: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden border-[1.5px] border-ink bg-paper-3 ${className}`}>
      {cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset(cover)}
          alt={`${title} artwork`}
          loading="lazy"
          className="h-full w-full object-cover mix-blend-multiply"
        />
      ) : (
        <ProceduralCover seed={title} title={title} />
      )}
    </div>
  );
}
