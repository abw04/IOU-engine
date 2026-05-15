import { motion } from "framer-motion";
import { useMemo } from "react";

const branches = [
  {
    label: "Foundations",
    range: "01–08",
    nodes: ["Definition", "Lexical roots", "Categories", "Scope"],
  },
  {
    label: "Three Categories",
    range: "09–17",
    nodes: ["Rubūbiyyah", "Ulūhiyyah", "Asmāʾ wa-Ṣifāt", "Proofs"],
  },
  {
    label: "Application",
    range: "18–25",
    nodes: ["Doubts", "Daily life", "The heart", "Synthesis"],
  },
];

export function MindMap() {
  const W = 1200, H = 480, cx = W / 2, cy = H / 2;
  const points = useMemo(() => {
    return branches.map((b, i) => {
      const angle = (-Math.PI / 2) + (i - 1) * (Math.PI / 2.2);
      const r = 180;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r * 0.7;
      const leaves = b.nodes.map((n, j) => {
        const a = angle + (j - (b.nodes.length - 1) / 2) * 0.32;
        const lr = 170;
        return {
          name: n,
          x: x + Math.cos(a) * lr,
          y: y + Math.sin(a) * lr * 0.55,
        };
      });
      return { ...b, x, y, leaves };
    });
  }, []);

  return (
    <section className="border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24">
        <div className="flex items-baseline justify-between mb-10">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-ink-faint mb-3">
              § II — Mental Model
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">How the course breathes.</h2>
          </div>
          <div className="hidden md:block text-xs text-ink-muted max-w-xs text-right">
            Three arcs. Twenty-five halaqāt. One thread connecting definition, evidence, and application.
          </div>
        </div>

        <div className="hairline border border-rule rounded-lg bg-card overflow-hidden">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
            {/* center */}
            <motion.circle
              cx={cx} cy={cy} r="6" fill="var(--ink)"
              initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
            />
            <motion.text
              x={cx} y={cy + 28} textAnchor="middle"
              className="font-serif fill-ink"
              style={{ fontSize: 18 }}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Tawḥīd
            </motion.text>

            {points.map((p, i) => (
              <g key={p.label}>
                <motion.path
                  d={`M ${cx} ${cy} Q ${(cx + p.x) / 2} ${cy} ${p.x} ${p.y}`}
                  stroke="var(--ink-faint)" strokeWidth="0.75" fill="none"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease: [0.2, 0.8, 0.2, 1] }}
                />
                <motion.circle
                  cx={p.x} cy={p.y} r="4" fill="var(--ink)"
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 280, damping: 20, delay: 0.5 + i * 0.15 }}
                />
                <motion.text
                  x={p.x} y={p.y - 16} textAnchor="middle"
                  className="font-serif fill-ink" style={{ fontSize: 16 }}
                  initial={{ opacity: 0, y: p.y - 8 }} whileInView={{ opacity: 1, y: p.y - 16 }} viewport={{ once: true }}
                  transition={{ delay: 0.6 + i * 0.15 }}
                >
                  {p.label}
                </motion.text>
                <motion.text
                  x={p.x} y={p.y + 22} textAnchor="middle"
                  className="fill-ink-faint font-mono" style={{ fontSize: 10, letterSpacing: "0.15em" }}
                  initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                  transition={{ delay: 0.7 + i * 0.15 }}
                >
                  {p.range}
                </motion.text>

                {p.leaves.map((l, j) => (
                  <g key={l.name}>
                    <motion.line
                      x1={p.x} y1={p.y} x2={l.x} y2={l.y}
                      stroke="var(--rule)" strokeWidth="0.5"
                      initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.8 + i * 0.15 + j * 0.06 }}
                    />
                    <motion.circle
                      cx={l.x} cy={l.y} r="2" fill="var(--ink-muted)"
                      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                      transition={{ delay: 1 + i * 0.15 + j * 0.06 }}
                    />
                    <motion.text
                      x={l.x} y={l.y + (l.y > cy ? 16 : -10)} textAnchor="middle"
                      className="fill-ink-muted" style={{ fontSize: 11 }}
                      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                      transition={{ delay: 1.05 + i * 0.15 + j * 0.06 }}
                    >
                      {l.name}
                    </motion.text>
                  </g>
                ))}
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
