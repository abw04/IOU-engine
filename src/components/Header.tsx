import { motion } from "framer-motion";
import { Search, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

type Props = {
  onOpenSearch: () => void;
};

export function Header({ onOpenSearch }: Props) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "backdrop-blur-md bg-paper/80 hairline border-b border-rule" : "bg-paper"
        }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-16 flex items-center gap-6">
        {/* Logo + course dropdown */}
        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="group flex items-center gap-2 outline-none">
            <div className="h-7 w-7 rounded-sm bg-ink text-paper grid place-items-center font-serif text-base">
              ḥ
            </div>
            <span className="font-serif text-lg leading-none group-hover:text-ink-muted transition-colors">HSI</span>
          </Link>
          <span className="text-ink-faint">/</span>
          <button className="group flex items-center gap-2 outline-none">
            <span className="text-ink-muted underline-grow">Tawḥīd I</span>
            <ChevronDown className="h-3.5 w-3.5 text-ink-faint group-hover:text-ink transition-colors" />
          </button>
        </div>

        {/* Command-K search */}
        <button
          onClick={onOpenSearch}
          className="flex-1 max-w-xl mx-auto h-9 px-3 hairline border border-rule rounded-md flex items-center gap-2 text-sm text-ink-faint hover:border-ink-muted hover:text-ink-muted transition-colors group"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="flex-1 text-left">Search topics, dalil…</span>
          <kbd className="font-mono text-[10px] tracking-wider text-ink-faint border border-rule rounded px-1.5 py-0.5 bg-paper">
            ⌘K
          </kbd>
        </button>

        {/* Empty placeholder to balance the layout if needed, or just let search expand */}
        <div className="w-[104px] hidden sm:block"></div>
      </div>
    </motion.header>
  );
}
