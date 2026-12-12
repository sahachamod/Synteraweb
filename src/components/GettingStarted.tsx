"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const steps = [
  {
    num: "1",
    title: "Install",
    code: "$ curl -sSf https://raw.githubusercontent.com/sahachamod/Syntera/main/install.sh | sh",
    desc: "One-command installer for Linux and macOS. Auto-detects your distro, installs Rust toolchain and Syntara CLI. PowerShell script available for Windows.",
  },
  {
    num: "2",
    title: "Create",
    code: "$ syntara new my-app",
    desc: "Interactive project scaffolding — choose your database (100+), cryptography mode (18), CSS framework (15+), and infrastructure setup (30+). Or use --defaults for recommended config.",
  },
  {
    num: "3",
    title: "Serve",
    code: "$ cd my-app && syntara serve",
    desc: "Start the development server with hot reload. Your Axum-powered API is live at localhost:3000 with post-quantum crypto enabled.",
  },
];

export default function GettingStarted() {
  return (
    <section className="py-20" id="docs">
      <div className="max-w-[1180px] mx-auto px-6">
        <AnimateOnScroll>
          <div className="mb-12 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2.5">
              Getting Started
            </p>
            <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy mb-3">
              Up and running in minutes
            </h2>
            <p className="text-base text-gray-500 leading-relaxed">
              Install the CLI, create a project, and start building. The
              framework handles cryptography, database configuration, and
              infrastructure so you can focus on business logic.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-3 gap-6 mb-9">
          {steps.map((step, i) => (
            <AnimateOnScroll key={step.num} delay={i * 0.12}>
              <div className="group p-7 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md hover:shadow-black/[0.03] transition-all duration-300">
                <div className="w-8 h-8 flex items-center justify-center bg-brand text-white text-sm font-bold rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  {step.num}
                </div>
                <h3 className="text-base font-bold text-navy mb-3">{step.title}</h3>
                <div className="bg-navy text-white/85 rounded-md px-4 py-2.5 font-mono text-[13px] mb-3 overflow-x-auto">
                  <code>{step.code}</code>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll>
          <div className="flex gap-3 flex-wrap">
            <Link
              href="/docs"
              className="inline-flex items-center px-6 py-2.5 text-sm font-semibold rounded-md bg-brand text-white hover:bg-brand-hover transition"
            >
              Read the Docs →
            </Link>
            <Link
              href="https://github.com/sahachamod/Syntera"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-2.5 text-sm font-semibold rounded-md border border-gray-300 text-navy hover:border-navy transition"
            >
              View on GitHub →
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
