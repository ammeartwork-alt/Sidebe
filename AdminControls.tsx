"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";

export function DeleteTrackButton({
  trackId,
  label = "Delete",
}: {
  trackId: number;
  label?: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function remove() {
    if (busy) return;
    if (!window.confirm("Remove this track and its note from the public feed?"))
      return;
    setBusy(true);
    try {
      const res = await fetch(`/api/tracks/${trackId}`, { method: "DELETE" });
      if (res.ok) router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={remove}
      disabled={busy}
      aria-label="Delete this track"
      className="flex min-h-[40px] items-center gap-1.5 border-[1.5px] border-ink bg-paper px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/70 transition-colors hover:bg-pink hover:text-paper"
    >
      {busy ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
      {label}
    </button>
  );
}

export function DemoWipeButton({ count }: { count: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function wipe() {
    const answer = window.prompt(
      `This permanently deletes the ${count} seeded demo listeners and everything they posted, liked or followed. Type REMOVE DEMO DATA to confirm.`
    );
    if (answer !== "REMOVE DEMO DATA") {
      if (answer !== null) setError('Type "REMOVE DEMO DATA" exactly.');
      return;
    }
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/admin/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirm: answer }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error ?? "Could not remove demo data.");
      else router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button type="button" onClick={wipe} disabled={busy} className="btn w-full">
        {busy ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
        Remove {count} demo listener{count === 1 ? "" : "s"}
      </button>
      {error && (
        <p role="alert" className="mt-2 text-xs font-medium text-riso-dark">
          {error}
        </p>
      )}
      <p className="mt-2 text-xs leading-relaxed text-greige">
        Only deletes the seeded @sideb.fm accounts. Real signups are never
        touched.
      </p>
    </div>
  );
}
