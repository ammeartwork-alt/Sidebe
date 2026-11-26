export default function Loading() {
  return (
    <div
      className="flex min-h-[70svh] items-center justify-center px-4"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="text-center">
        <svg
          viewBox="0 0 200 200"
          className="mx-auto h-24 w-24 spin-record"
          aria-hidden="true"
        >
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
          <circle cx="100" cy="100" r="30" fill="#ff4a17" />
          <circle cx="100" cy="100" r="5" fill="#f2ece1" />
        </svg>
        <p className="label mt-5 text-greige">Dropping the needle…</p>
      </div>
    </div>
  );
}
