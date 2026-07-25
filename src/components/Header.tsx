import { motion } from "framer-motion";
import { Search, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

type Props = {
  onOpenSearch: () => void;
  courseTitle: string;
};

export function Header({ onOpenSearch, courseTitle }: Props) {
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
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "backdrop-blur-md bg-paper/80 hairline border-b border-rule" : "bg-paper"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-16 flex items-center gap-6">
        {/* Logo + course dropdown */}
        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="group flex items-center outline-none">
            {/* We use an img tag for the provided logo. */}
            <div className="relative flex items-center justify-center">
              <img
                src="/logo.png"
                alt="IOU Revision Engine"
                className="h-8 w-auto object-contain transition-opacity group-hover:opacity-80"
                onError={(e) => {
                  // Fallback to composite lucide icon if the image file isn't in the public folder yet
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextElementSibling?.classList.remove("hidden");
                }}
              />
              <div className="hidden h-7 w-7 text-ink relative flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute mt-1"
                >
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
            </div>
          </Link>
          <span className="text-ink-faint">/</span>
          <button className="group flex items-center gap-2 outline-none">
            <span className="text-ink-muted underline-grow">{courseTitle}</span>
            <ChevronDown className="h-3.5 w-3.5 text-ink-faint group-hover:text-ink transition-colors" />
          </button>
        </div>

        {/* Command-K search */}
        <button
          onClick={onOpenSearch}
          className="flex-1 max-w-xl mx-auto h-9 px-3 hairline border border-rule rounded-md flex items-center gap-2 text-sm text-ink-faint hover:border-ink-muted hover:text-ink-muted transition-colors group"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="flex-1 text-left">Search lectures, terms…</span>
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
