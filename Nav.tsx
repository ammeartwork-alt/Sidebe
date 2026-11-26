"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Compass, Home, LogOut, Plus, Quote, User } from "lucide-react";
import AddTrackModal from "@/components/AddTrackModal";

type NavUser = { name: string; handle: string; owner?: boolean } | null;

function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="14.5" fill="#16130f" />
      <circle cx="16" cy="16" r="10" fill="none" stroke="#f2ece1" strokeWidth="1" opacity="0.55" />
      <circle cx="16" cy="16" r="7" fill="#ff4a17" />
      <circle cx="16" cy="16" r="2.2" fill="#f2ece1" />
      <path d="M16 1.5 A14.5 14.5 0 0 1 30.5 16" stroke="#ff4a17" strokeWidth="3" fill="none" />
    </svg>
  );
}

const tabs = [
  { href: "/", label: "Feed", icon: Home },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/quotes", label: "Quotes", icon: Quote },
];

export default function Nav({ user }: { user: NavUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    setMenu(false);
    setOpen(false);
  }, [pathname]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setMenu(false);
    router.push("/");
    router.refresh();
  }

  const profileHref = user ? `/u/${user.handle}` : "/login";

  return (
    <>
      {/* sleeve spine */}
      <div className="fixed inset-y-0 left-0 z-40 hidden w-[46px] border-r-[1.5px] border-ink bg-paper-2 md:flex md:flex-col md:items-center md:justify-between md:py-5">
        <Link href="/" aria-label="SIDEB home" className="mt-1">
          <Mark className="h-6 w-6" />
        </Link>
        <p className="spine-text label rotate-180 text-ink/70">
          SIDEB · SIDE B, TRACK THREE · A PUBLIC LISTENING ROOM
        </p>
        <span className="label text-riso">B</span>
      </div>

      <header className="sticky top-0 z-30 border-b-[1.5px] border-ink bg-paper/95 backdrop-blur-sm md:pl-[46px]">
        <div className="flex h-14 items-center justify-between gap-3 px-4 md:h-16 md:px-7">
          <Link href="/" className="flex items-center gap-2 md:hidden">
            <Mark className="h-6 w-6" />
            <span className="display text-2xl leading-none">SIDEB</span>
          </Link>
          <Link href="/" className="hidden items-center gap-3 md:flex">
            <span className="display text-3xl leading-none">SIDEB</span>
            <span className="label hidden text-greige lg:inline">
              the songs you love, in public
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {tabs.map((t) => {
              const active = pathname === t.href;
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  className={`label px-3 py-2 transition-colors ${
                    active
                      ? "bg-ink text-paper"
                      : "text-ink/70 hover:text-riso"
                  }`}
                >
                  {t.label}
                </Link>
              );
            })}
            {user && (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="btn ml-2"
              >
                <Plus size={15} strokeWidth={2.5} /> Add music
              </button>
            )}
            {user ? (
              <div className="relative ml-2">
                    <button
                      type="button"
                      onClick={() => setMenu((v) => !v)}
                      className="flex h-10 items-center gap-2 border-[1.5px] border-ink bg-riso px-3 text-paper transition-transform hover:-translate-y-0.5"
                      aria-expanded={menu}
                    >
                      <span className="label">
                        {user.owner ? "★ " : ""}
                        {user.name.split(" ")[0]}
                      </span>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-[10px] font-bold text-paper">
                    {user.name[0]?.toUpperCase()}
                  </span>
                </button>
                {menu && (
                  <div className="absolute right-0 top-12 w-48 border-[1.5px] border-ink bg-[#fbf7ef] shadow-[4px_4px_0_#16130f]">
                    <Link
                      href={profileHref}
                      className="label block px-4 py-3 hover:bg-paper-2"
                    >
                      My profile
                    </Link>
                    {user?.owner && (
                      <Link
                        href="/admin"
                        className="label block px-4 py-3 text-riso hover:bg-paper-2"
                      >
                        Owner dashboard
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={logout}
                      className="label flex w-full items-center gap-2 px-4 py-3 text-left hover:bg-paper-2"
                    >
                      <LogOut size={14} /> Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="btn ml-2">
                Sign in
              </Link>
            )}
          </nav>

          <Link
            href={user ? profileHref : "/login"}
            className="label flex h-9 items-center gap-2 border-[1.5px] border-ink bg-ink px-3 text-paper md:hidden"
          >
            <User size={14} />
            {user ? user.name.split(" ")[0] : "Sign in"}
          </Link>
        </div>
      </header>

      {/* mobile tab bar */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t-[1.5px] border-ink bg-paper-2 md:hidden">
        <div className="grid grid-cols-5" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
          {tabs.map((t) => {
            const active = pathname === t.href;
            const Icon = t.icon;
            return (
              <Link
                key={t.href}
                href={t.href}
                className={`flex min-h-[58px] flex-col items-center justify-center gap-1 ${
                  active ? "bg-ink text-paper" : "text-ink"
                }`}
              >
                <Icon size={19} strokeWidth={active ? 2.4 : 1.8} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
                  {t.label}
                </span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => (user ? setOpen(true) : router.push("/login"))}
            className="flex min-h-[58px] flex-col items-center justify-center gap-1 bg-riso text-paper"
            aria-label={user ? "Add music" : "Sign in to add music"}
          >
            <Plus size={20} strokeWidth={2.6} />
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
              {user ? "Add" : "Join"}
            </span>
          </button>
          <Link
            href={profileHref}
            className={`flex min-h-[58px] flex-col items-center justify-center gap-1 ${
              pathname.startsWith("/u/") ? "bg-ink text-paper" : "text-ink"
            }`}
          >
            <User size={19} strokeWidth={pathname.startsWith("/u/") ? 2.4 : 1.8} />
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
              {user ? "Me" : "Log in"}
            </span>
          </Link>
        </div>
      </nav>

      {open && (
        <AddTrackModal
          onClose={() => setOpen(false)}
          onDone={() => {
            setOpen(false);
            router.refresh();
          }}
        />
      )}
      {menu && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-20 cursor-default"
          onClick={() => setMenu(false)}
        />
      )}

    </>
  );
}
