import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <nav className="glass rounded-full flex items-center justify-between px-5 py-2.5">
          <Link href="/" className="font-mono text-sm tracking-tight">
            <span className="text-gradient font-semibold">◯ portfolio</span>
          </Link>
          <ul className="hidden md:flex items-center gap-1 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="px-3 py-1.5 rounded-full text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-white/5 transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="text-xs px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 transition-colors"
          >
            Get in touch →
          </Link>
        </nav>
      </div>
    </header>
  );
}
