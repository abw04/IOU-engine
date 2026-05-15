export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="font-serif text-2xl">HSI · Revision Engine</div>
        <div className="text-xs text-ink-faint font-mono uppercase tracking-[0.2em]">
          Offline · v1.0 · {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
}
