import { motion } from "framer-motion";
import { useState } from "react";
import type { Dalil } from "@/lib/course-data";

export function Flashcard({ dalil, index }: { dalil: Dalil; index: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.button
      onClick={() => setFlipped((f) => !f)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
      whileHover={{ y: -2 }}
      className="perspective-1000 text-left w-full group"
    >
      <motion.div
        className="grid preserve-3d w-full h-full"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
      >
        {/* Front — Arabic */}
        <div className="col-start-1 row-start-1 backface-hidden hairline border border-rule rounded-md bg-card p-6 flex flex-col justify-between group-hover:border-ink-muted transition-colors min-h-[300px] sm:min-h-[350px]">
          <div className="flex items-start justify-between text-[10px] uppercase tracking-[0.2em] text-ink-faint pb-4">
            <span>Dalīl · {String(index + 1).padStart(2, "0")}</span>
            <span>tap to flip</span>
          </div>
          <div className="font-arabic text-3xl md:text-[2rem] leading-[1.7] text-ink text-right py-4 flex-grow flex flex-col justify-center">
            {dalil.arabic}
          </div>
          <div className="text-[11px] text-ink-muted font-mono pt-4">{dalil.source}</div>
        </div>
        {/* Back — translation */}
        <div className="col-start-1 row-start-1 backface-hidden rotate-y-180 rounded-md bg-ink text-paper p-6 flex flex-col justify-between min-h-[300px] sm:min-h-[350px]">
          <div className="flex items-start justify-between text-[10px] uppercase tracking-[0.2em] text-paper/50 pb-4">
            <span>Translation</span>
            <span>{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div className="font-serif text-xl md:text-2xl leading-snug py-4 flex-grow flex flex-col justify-center">
            "{dalil.translation}"
          </div>
          <div className="text-[11px] text-paper/60 font-mono pt-4">{dalil.source}</div>
        </div>
      </motion.div>
    </motion.button>
  );
}
