"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ShieldCheck } from "lucide-react";

export default function OwnerSetupForm({ needsCode }: { needsCode: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/setup", {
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
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error — try again.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-5 space-y-4">
      {needsCode && (
        <label className="block">
          <span className="label block pb-1.5">Setup code</span>
          <input
            name="code"
            required
            className="field"
            placeholder="Only the site owner has this"
            autoComplete="off"
          />
        </label>
      )}

      <label className="block">
        <span className="label block pb-1.5">Your email — the one you own</span>
        <input
          name="email"
          type="email"
          required
          inputMode="email"
          autoComplete="email"
          className="field"
          placeholder="you@yourdomain.com"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="label block pb-1.5">Your name</span>
          <input
            name="name"
            required
            minLength={2}
            autoComplete="name"
            className="field"
            placeholder="Alex Rivera"
          />
        </label>
        <label className="block">
          <span className="label block pb-1.5">Handle</span>
          <input
            name="handle"
            className="field"
            pattern="[A-Za-z0-9_]{2,20}"
            title="Letters, numbers and underscores only"
            placeholder="alex"
          />
        </label>
      </div>

      <label className="block">
        <span className="label block pb-1.5">Password</span>
        <input
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className="field"
          placeholder="At least 8 characters"
        />
      </label>

      {error && (
        <p
          role="alert"
          className="border-[1.5px] border-ink bg-pink/25 px-3 py-2 text-sm font-medium"
        >
          {error}
        </p>
      )}

      <button type="submit" disabled={busy} className="btn w-full disabled:opacity-60">
        {busy ? <Loader2 size={15} className="animate-spin" /> : <ShieldCheck size={15} />}
        {busy ? "Claiming…" : "Claim this site"}
      </button>

      <p className="text-xs leading-relaxed text-greige">
        Your email is stored once, used only to sign you in, and is never shown
        on any public page.
      </p>
    </form>
  );
}
