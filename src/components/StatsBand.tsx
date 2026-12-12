"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 2500000, label: "Monthly downloads", display: (n: number) => `${(n / 1_000_000).toFixed(1)}M+` },
  { value: 48000, label: "GitHub stars", display: (n: number) => `${(n / 1000).toFixed(0)}K+` },
  { value: 350, label: "Contributors", display: (n: number) => `${n}+` },
  { value: 120, label: "Releases", display: (n: number) => `${n}+` },
  { value: 50000, label: "Enterprise users", display: (n: number) => `${(n / 1000).toFixed(0)}K+` },
  { value: 90, label: "Countries", display: (n: number) => `${n}+` },
];

function Counter({ target, display }: { target: number; display: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [inView, target]);

  return <span ref={ref}>{display(count)}</span>;
}

export default function StatsBand() {
  return (
    <section className="bg-navy text-white py-14 overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-2xl font-bold mb-10 opacity-90"
        >
          Trusted for scale
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <strong className="block text-[1.75rem] font-extrabold text-brand mb-1">
                <Counter target={s.value} display={s.display} />
              </strong>
              <span className="text-[13px] opacity-60">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
