import { MessageSquare } from "lucide-react";

export function FeedbackButton() {
  return (
    <a
      href="https://forms.gle/usjcrWU9g6T3ykvc8"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed top-1/2 right-0 -translate-y-1/2 z-50 flex items-center gap-2 bg-paper/80 backdrop-blur-md border border-r-0 border-rule px-3 py-2 text-sm text-ink-muted hover:text-ink hover:bg-paper transition-all duration-300 rounded-l-md shadow-sm group overflow-hidden max-w-[44px] hover:max-w-[120px]"
      aria-label="Submit Feedback"
    >
      <MessageSquare className="h-4 w-4 shrink-0" />
      <span className="whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Feedback
      </span>
    </a>
  );
}
