"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const cards = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
    label: "Architecture",
    title: "Modular System",
    desc: "Organize your application into self-contained modules with clear boundaries and dependency injection.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    label: "APIs",
    title: "REST & GraphQL",
    desc: "Build type-safe REST APIs and GraphQL endpoints with decorators, validation, and automatic documentation.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
    label: "Scale",
    title: "Microservices",
    desc: "Native support for distributed architectures with TCP, Redis, MQTT, gRPC, Kafka, and RabbitMQ transports.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    label: "Security",
    title: "Auth & Guards",
    desc: "Passport integration, JWT, role-based access control, and custom guard strategies out of the box.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    label: "Developer Experience",
    title: "TypeScript First",
    desc: "Full TypeScript support with decorators, generics, and strict type checking for compile-time safety.",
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
              Everything you need to build, connect, and run
            </h2>
            <p className="text-base text-gray-500 leading-relaxed">
              A complete platform for server-side application development, from
              framework primitives to deployment infrastructure.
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
                  href="#"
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
