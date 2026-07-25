import { motion } from "framer-motion";
import { useState } from "react";
import type { RevisionCard } from "@/lib/types";

export function Flashcard({ card, index }: { card: RevisionCard; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.button
      onClick={() => setFlipped((value) => !value)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -2 }}
      className="perspective-1000 text-left w-full group"
    >
      <motion.div
        className="grid preserve-3d w-full h-full"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
      >
        <div className="col-start-1 row-start-1 backface-hidden hairline border border-rule rounded-md bg-card p-6 flex flex-col justify-between group-hover:border-ink-muted transition-colors min-h-[300px]">
          <div className="flex items-start justify-between text-[10px] uppercase tracking-[0.2em] text-ink-faint pb-4">
            <span>Card · {String(index + 1).padStart(2, "0")}</span>
            <span>tap to reveal</span>
          </div>
          <div className="font-serif text-2xl md:text-3xl leading-snug text-ink py-4 flex-grow flex items-center">
            {card.front}
          </div>
          <div className="text-[11px] text-ink-muted font-mono pt-4">{card.source}</div>
        </div>

        <div className="col-start-1 row-start-1 backface-hidden rotate-y-180 rounded-md bg-ink text-paper p-6 flex flex-col justify-between min-h-[300px]">
          <div className="flex items-start justify-between text-[10px] uppercase tracking-[0.2em] text-paper/50 pb-4">
            <span>Answer</span>
            <span>{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div className="font-serif text-xl md:text-2xl leading-snug py-4 flex-grow flex items-center">
            {card.back}
          </div>
          <div className="text-[11px] text-paper/60 font-mono pt-4">{card.source}</div>
        </div>
      </motion.div>
    </motion.button>
  );
}
