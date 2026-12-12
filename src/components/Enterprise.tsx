"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const checkItems = [
  "Technical guidance and architecture review",
  "Team training and mentoring sessions",
  "Security audits and performance tuning",
  "Code reviews and best practices",
  "Long-term support and upgrade assistance",
  "Priority issue resolution with SLA",
];

const testimonials = [
  {
    quote:
      "Syntera Frame transformed how we build backend services. The modular architecture and built-in tooling cut our development time in half.",
    name: "Jamie Delgado",
    role: "VP of Engineering, TechVault",
  },
  {
    quote:
      "The enterprise support team helped us migrate 40 services in under three months. Their expertise was invaluable.",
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
                Enterprise
              </p>
              <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy mb-4">
                Official support from the team behind Syntera Frame
              </h2>
              <p className="text-base text-gray-500 leading-relaxed mb-6">
                Get direct access to framework maintainers for architecture
                reviews, performance optimization, security audits, and migration
                assistance.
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
                href="#"
                className="inline-flex items-center px-6 py-2.5 text-sm font-semibold rounded-md bg-brand text-white hover:bg-brand-hover transition"
              >
                Contact Sales →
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
