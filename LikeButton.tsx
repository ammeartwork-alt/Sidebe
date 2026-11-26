"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

export default function LikeButton({
  trackId,
  initialLiked,
  initialCount,
  loggedIn,
}: {
  trackId: number;
  initialLiked: boolean;
  initialCount: number;
  loggedIn: boolean;
}) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    if (!loggedIn || busy) return;
    setBusy(true);
    const prevLiked = liked;
    const prevCount = count;
    setLiked(!prevLiked);
    setCount(prevCount + (prevLiked ? -1 : 1));
    try {
      const res = await fetch(`/api/tracks/${trackId}/like`, { method: "POST" });
      if (res.status === 401) {
        setLiked(prevLiked);
        setCount(prevCount);
        window.location.href = "/login";
        return;
      }
      const data = await res.json();
      if (res.ok) {
        setLiked(data.liked);
        setCount(data.count);
      } else {
        setLiked(prevLiked);
        setCount(prevCount);
      }
    } catch {
      setLiked(prevLiked);
      setCount(prevCount);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={liked}
      aria-label={liked ? "Unlike this track" : "Like this track"}
      className={`flex min-h-[40px] items-center gap-2 border-[1.5px] border-ink px-3 transition-colors ${
        liked ? "bg-pink text-paper" : "bg-paper text-ink hover:bg-pink hover:text-paper"
      } ${loggedIn ? "" : "cursor-not-allowed opacity-70"}`}
    >
      <Heart size={16} fill={liked ? "currentColor" : "none"} strokeWidth={2} />
      <span className="text-sm font-semibold tabular-nums">{count}</span>
    </button>
  );
}
