import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t-[1.5px] border-ink bg-paper-2">
      <div className="mx-auto max-w-[1500px] px-4 py-10 md:px-10">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-[clamp(3rem,9vw,6rem)] leading-[0.8]">
              Side<span className="text-riso">B</span>
            </p>
            <p className="voice mt-3 max-w-sm text-lg text-ink/80">
              A public listening room for people who still read liner notes.
            </p>
          </div>

          <nav className="md:col-span-3">
            <p className="label text-greige">The room</p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                ["/", "Feed"],
                ["/discover", "Discover listeners"],
                ["/quotes", "Quote wall"],
                ["/signup", "Create an account"],
                ["/login", "Sign in"],
                ["/deploy", "Make this site public"],
                ["/setup", "Claim owner account"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="underline decoration-dotted underline-offset-4 hover:text-riso"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label text-greige">Good to know</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">
              Your email is the only credential — sign in once and the same
              profile follows you across Android, iPhone, tablet and desktop.
              Email addresses are never shown on any public page.
            </p>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t-[1.5px] border-ink pt-4">
          <p className="label text-greige">© MMXXVI SIDEB · printed in two inks</p>
          <p className="label text-greige">Headphones recommended</p>
        </div>
      </div>
    </footer>
  );
}
