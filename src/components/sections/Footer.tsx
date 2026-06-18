export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--color-fg-muted)]">
        <p>© {new Date().getFullYear()} — Crafted with intention.</p>
        <p className="font-mono text-xs">built with Next.js · R3F · Supabase</p>
      </div>
    </footer>
  );
}
