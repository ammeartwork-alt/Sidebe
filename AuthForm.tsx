"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Mail } from "lucide-react";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch(
        mode === "login" ? "/api/auth/login" : "/api/auth/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        setBusy(false);
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Network error — check your connection and try again.");
      setBusy(false);
    }
  }

  return (
    <div className="card w-full max-w-md p-6 sm:p-7">
      <p className="label flex items-center gap-2 text-riso">
        <Mail size={14} /> {mode === "login" ? "Welcome back" : "New listener"}
      </p>
      <h1 className="display mt-2 whitespace-pre-line text-[clamp(2.4rem,7vw,3.4rem)]">
        {mode === "login" ? "Sign in" : "Open your\nside B"}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink/75">
        {mode === "login" ? (
          <>
            No password managers, no social buttons — just the email you already
            use everywhere else.
          </>
        ) : (
          <>
            Your email is your key. One address, one profile, every device —
            Android, iPhone, laptop.
          </>
        )}
      </p>

      <form onSubmit={submit} className="mt-5 space-y-4">
        {mode === "signup" && (
          <>
            <label className="block">
              <span className="label block pb-1.5">Your name</span>
              <input
                name="name"
                required
                minLength={2}
                autoComplete="name"
                className="field"
                placeholder="Mira Solano"
              />
            </label>
            <label className="block">
              <span className="label block pb-1.5">Handle</span>
              <input
                name="handle"
                className="field"
                pattern="[A-Za-z0-9_]{2,20}"
                title="Letters, numbers and underscores only"
                placeholder="mira"
              />
            </label>
          </>
        )}

        <label className="block">
          <span className="label block pb-1.5">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            className="field"
            placeholder="you@example.com"
          />
        </label>

        <label className="block">
          <span className="label block pb-1.5">Password</span>
          <input
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            className="field"
            placeholder={mode === "login" ? "••••••••" : "At least 8 characters"}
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
          {busy && <Loader2 size={15} className="animate-spin" />}
          {busy ? "One second…" : mode === "login" ? "Enter the room" : "Create account"}
        </button>
      </form>

      <div className="mt-5 border-t-[1.5px] border-dashed border-ink/40 pt-4 text-sm">
        {mode === "login" ? (
          <p className="text-ink/75">
            First time?{" "}
            <Link href="/signup" className="font-semibold text-blue underline underline-offset-4">
              Create an account with your email
            </Link>
          </p>
        ) : (
          <p className="text-ink/75">
            Already have one?{" "}
            <Link href="/login" className="font-semibold text-blue underline underline-offset-4">
              Sign in instead
            </Link>
          </p>
        )}
        <p className="label mt-3 text-greige">
          One email, every device — no app store required.
        </p>
      </div>
    </div>
  );
}
