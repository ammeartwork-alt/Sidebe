"use client";

import { useState } from "react";
import { Loader2, X } from "lucide-react";

export default function AddTrackModal({
  onClose,
  onDone,
}: {
  onClose: () => void;
  onDone: () => void;
}) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/tracks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        setBusy(false);
        return;
      }
      onDone();
    } catch {
      setError("Network error — try again.");
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Add music"
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto border-[1.5px] border-ink bg-paper shadow-[6px_6px_0_#16130f] sm:max-h-[88dvh]"
      >
        <div className="flex items-center justify-between border-b-[1.5px] border-ink bg-riso px-5 py-3 text-paper">
          <div>
            <p className="label opacity-80">Side B / new entry</p>
            <h2 className="display text-3xl leading-none">Add a track</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="label block pb-1.5">Song title *</span>
              <input name="title" required className="field" placeholder="Nightcall" />
            </label>
            <label className="block">
              <span className="label block pb-1.5">Artist *</span>
              <input name="artist" required className="field" placeholder="Kavinsky" />
            </label>
            <label className="block">
              <span className="label block pb-1.5">Album</span>
              <input name="album" className="field" placeholder="OutRun" />
            </label>
            <label className="block">
              <span className="label block pb-1.5">Mood</span>
              <input name="mood" className="field" placeholder="night drive" />
            </label>
          </div>

          <label className="block">
            <span className="label block pb-1.5">Link (optional)</span>
            <input
              name="link"
              type="url"
              className="field"
              placeholder="https://…"
            />
          </label>

          <label className="block">
            <span className="label block pb-1.5">Why it matters *</span>
            <textarea
              name="note"
              required
              rows={4}
              maxLength={600}
              className="field resize-none"
              placeholder="Where were you the first time you heard it? What does it do to the room?"
            />
          </label>

          {error && (
            <p className="border-[1.5px] border-ink bg-pink/20 px-3 py-2 text-sm font-medium">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <button type="submit" disabled={busy} className="btn disabled:opacity-60">
              {busy ? <Loader2 size={15} className="animate-spin" /> : null}
              {busy ? "Posting…" : "Post to the feed"}
            </button>
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
