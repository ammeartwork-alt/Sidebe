const tones = [
  "bg-riso text-paper",
  "bg-blue text-paper",
  "bg-ink text-paper",
  "bg-pink text-paper",
  "bg-paper-3 text-ink",
];

export default function Avatar({
  name,
  size = 36,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  const tone = tones[h % tones.length];

  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full border-[1.5px] border-ink font-bold leading-none ${tone} ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}
    >
      {initials || "?"}
    </span>
  );
}
