"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { signOutAction } from "@/actions/auth";

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/hero", label: "Hero" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/experience", label: "Experience" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/achievements", label: "Achievements" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 border-r border-[var(--color-border)] min-h-screen bg-[var(--color-bg-soft)]/60 backdrop-blur-md flex flex-col">
      <div className="p-6">
        <Link href="/" className="font-mono text-sm">
          <span className="text-gradient font-semibold">◯ portfolio</span>
        </Link>
        <p className="text-xs text-[var(--color-fg-muted)] mt-1">admin</p>
      </div>
      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block px-3 py-2 rounded-lg text-sm transition-colors",
                active
                  ? "bg-white/10 text-[var(--color-fg)]"
                  : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-white/5"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <form action={signOutAction} className="p-3">
        <button
          type="submit"
          className="w-full text-left px-3 py-2 rounded-lg text-sm text-[var(--color-fg-muted)] hover:text-rose-400 hover:bg-white/5 transition-colors"
        >
          Sign out
        </button>
      </form>
    </aside>
  );
}
