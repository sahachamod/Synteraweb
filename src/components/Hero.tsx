"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const codeLines = [
  { text: "import", cls: "text-purple-300" },
  { text: " { Controller, Get } ", cls: "text-white/85" },
  { text: "from", cls: "text-purple-300" },
  { text: " '@syntera/core'", cls: "text-green-300" },
  { text: ";", cls: "text-white/85" },
];

export default function Hero() {
  return (
    <section className="py-16 md:py-20 border-b border-gray-100">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-4"
            >
              Progressive Web Framework
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-[2.5rem] font-extrabold leading-[1.15] tracking-tight text-navy mb-5"
            >
              Build efficient, scalable server-side applications
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[17px] text-gray-500 leading-relaxed mb-7 max-w-lg"
            >
              Syntera Frame provides a robust architecture for TypeScript and
              Node.js applications. From single-file APIs to enterprise-grade
              distributed systems.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <Link
                href="/docs/installation"
                className="inline-flex items-center px-6 py-2.5 text-sm font-semibold rounded-md bg-brand text-white hover:bg-brand-hover transition"
              >
                Get Started →
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center px-6 py-2.5 text-sm font-semibold rounded-md border border-gray-300 text-navy hover:border-navy transition"
              >
                View Documentation →
              </Link>
            </motion.div>
          </div>

          {/* Code window */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-lg border border-gray-200 overflow-hidden bg-navy shadow-xl shadow-navy/10"
          >
            <div className="flex bg-navy-dark border-b border-white/[0.08]">
              <button className="px-4 py-2.5 text-xs font-medium text-white/90 border-b-2 border-brand bg-white/[0.03]">
                app.controller.ts
              </button>
              <button className="px-4 py-2.5 text-xs font-medium text-white/40 hover:text-white/60 transition">
                app.module.ts
              </button>
            </div>
            <pre className="p-5 text-[13px] leading-7 text-white/85 overflow-x-auto font-mono">
              <code>{codeLines.map((l, i) => (
                <span key={i} className={l.cls}>{l.text}</span>
              ))}
{`

`}<span className="text-yellow-300">@Controller</span>(<span className="text-green-300">&apos;hello&apos;</span>)
<span className="text-purple-300">export class</span> <span className="text-blue-300">HelloController</span> {`{`}

  <span className="text-yellow-300">@Get</span>()
  getHello(): <span className="text-blue-300">string</span> {`{`}
    <span className="text-purple-300">return</span> <span className="text-green-300">&apos;Hello, World!&apos;</span>;
  {`}`}
{`}`}</code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
