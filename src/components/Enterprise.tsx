"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const checkItems = [
  "Post-quantum cryptography enabled by default (18 modes, 4 categories)",
  "Zero-cost abstractions with Rust safety guarantees",
  "100+ database drivers across 9 categories with auto-configuration",
  "30+ infrastructure modes (Docker, Terraform, Ansible, K8s, cloud-native)",
  "15+ CSS/UI frameworks — Tailwind, Bootstrap, Bulma, Pico, Sass, and more",
  "19 pre-designed UI components — button, input, datepicker, tooltip, badge, spinner",
  "Auto-generated security keys (APP_KEY, JWT, session, CSRF) during project setup",
  "MIT licensed — free for commercial and enterprise use",
];

const testimonials = [
  {
    quote:
      "Syntara gave us post-quantum security out of the box. The ML-KEM-1024 integration, auto-generated security keys, and Terraform configs cut our infrastructure setup from weeks to hours.",
    name: "Jamie Delgado",
    role: "VP of Engineering, TechVault",
  },
  {
    quote:
      "We migrated from Node.js to Syntara and saw 10x throughput improvement. The intuitive DX and familiar project structure made the transition seamless for our team.",
    name: "Alex Kim",
    role: "CTO, NovaSoft",
  },
];

function CheckIcon() {
  return (
    <svg className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="9" fill="#fff4ef" />
      <path d="M5 9l3 3 5-5" stroke="#ff6b35" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Enterprise() {
  return (
    <section className="py-20" id="enterprise">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <AnimateOnScroll direction="left">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2.5">
                Enterprise Ready
              </p>
              <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy mb-4">
                Production-grade security and performance from day one
              </h2>
              <p className="text-base text-gray-500 leading-relaxed mb-6">
                Built with Rust&apos;s memory safety, fearless concurrency, and
                NIST-standardized post-quantum cryptography. Syntara is designed
                for applications where security and performance are non-negotiable.
              </p>
              <ul className="space-y-3 mb-6">
                {checkItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] text-gray-500">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="https://github.com/sahachamod/Syntera"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-2.5 text-sm font-semibold rounded-md bg-brand text-white hover:bg-brand-hover transition"
              >
                View on GitHub →
              </Link>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll direction="right">
            <div className="space-y-5">
              {testimonials.map((t) => (
                <blockquote
                  key={t.name}
                  className="p-6 bg-gray-50 rounded-lg border-l-[3px] border-brand"
                >
                  <p className="text-[15px] text-gray-700 leading-relaxed mb-3">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer>
                    <strong className="text-sm text-navy block">{t.name}</strong>
                    <span className="text-[13px] text-gray-400">{t.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
