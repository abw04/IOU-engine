export function Footer({ courseTitle }: { courseTitle: string }) {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="font-serif text-2xl">{courseTitle} · Revision Engine</div>
        <div className="flex flex-col md:items-end gap-2">
          <div className="text-xs text-ink-faint font-mono uppercase tracking-[0.2em]">
            Offline · v1.0 · {new Date().getFullYear()}
          </div>
          <div className="text-xs text-ink-faint font-mono">
            Transcript-grounded · local prototype
          </div>
        </div>
      </div>
    </footer>
  );
}
