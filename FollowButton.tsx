"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Plus } from "lucide-react";

export default function FollowButton({
  handle,
  initialFollowing,
  initialCount,
  loggedIn,
}: {
  handle: string;
  initialFollowing: boolean;
  initialCount: number;
  loggedIn: boolean;
}) {
  const [following, setFollowing] = useState(initialFollowing);
  const [count, setCount] = useState(initialCount);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function toggle() {
    if (!loggedIn) {
      router.push("/login");
      return;
    }
    if (busy) return;
    setBusy(true);
    const prevF = following;
    const prevC = count;
    setFollowing(!prevF);
    setCount(prevC + (prevF ? -1 : 1));
    try {
      const res = await fetch("/api/follow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle }),
      });
      if (res.ok) {
        const data = await res.json();
        setFollowing(data.following);
        setCount(data.count);
        router.refresh();
      } else {
        setFollowing(prevF);
        setCount(prevC);
      }
    } catch {
      setFollowing(prevF);
      setCount(prevC);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`btn ${following ? "btn-ghost" : ""}`}
      aria-pressed={following}
    >
      {following ? <Check size={15} /> : <Plus size={15} />}
      {following ? `Following · ${count}` : `Follow · ${count}`}
    </button>
  );
}
