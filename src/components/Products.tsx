"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const cards = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    label: "Security",
    title: "Post-Quantum Crypto",
    desc: "18 cryptography modes including ML-KEM-1024, ML-DSA-87, SLH-DSA, AES-256-GCM, ChaCha20-Poly1305, and hybrid configurations.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    label: "Data",
    title: "100+ Databases",
    desc: "9 database categories: Relational, NoSQL, Key-Value, Graph, Time-Series, Search, Cloud-Managed, Embedded, and Legacy.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    label: "Performance",
    title: "Rust Powered",
    desc: "Built on Axum with zero-cost abstractions, memory safety without garbage collection, and fearless concurrency.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
    label: "DevOps",
    title: "Infrastructure as Code",
    desc: "30+ infrastructure modes with auto-generated Docker, Terraform, Ansible, and Kubernetes configurations.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    label: "Developer Experience",
    title: "Intuitive Developer Experience",
    desc: "Clean project structure, 23+ CLI commands, interactive scaffolding with auto-generated security keys.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
    label: "Frontend",
    title: "19 UI Components",
    desc: "Pre-designed button, input, select, datepicker, file upload, tooltip, badge, spinner, and more — with 15+ CSS framework options.",
  },
];

export default function Products() {
  return (
    <section className="py-20" id="products">
      <div className="max-w-[1180px] mx-auto px-6">
        <AnimateOnScroll>
          <div className="mb-12 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2.5">
              Platform
            </p>
            <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy mb-3">
              Everything you need to build, secure, and deploy
            </h2>
            <p className="text-base text-gray-500 leading-relaxed">
              A batteries-included Rust web framework with post-quantum
              cryptography, multi-database ORM, and full infrastructure
              automation.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <AnimateOnScroll key={card.title} delay={i * 0.08}>
              <div className="group p-7 border border-gray-200 rounded-lg bg-white hover:border-gray-300 hover:shadow-md hover:shadow-black/[0.03] transition-all duration-300 hover:-translate-y-0.5">
                <div className="w-11 h-11 flex items-center justify-center bg-brand-light rounded-lg mb-5 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">
                  {card.label}
                </p>
                <h3 className="text-[17px] font-bold text-navy mb-2">{card.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{card.desc}</p>
                <Link
                  href="/docs"
                  className="text-[13px] font-semibold text-brand hover:opacity-80 transition"
                >
                  Learn more →
                </Link>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
