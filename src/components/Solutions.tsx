"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const solutions = [
  {
    label: "APIs",
    title: "REST & HTTP Services",
    desc: "Build production-grade REST APIs with automatic OpenAPI documentation, request validation, and serialization.",
  },
  {
    label: "Real-time",
    title: "WebSocket Applications",
    desc: "Build real-time features with WebSocket gateways, event-driven architecture, and scalable pub/sub patterns.",
  },
  {
    label: "Enterprise",
    title: "Distributed Systems",
    desc: "Microservice architectures with service discovery, circuit breakers, health checks, and distributed tracing.",
  },
];

export default function Solutions() {
  return (
    <section className="py-20 bg-gray-50" id="solutions">
      <div className="max-w-[1180px] mx-auto px-6">
        <AnimateOnScroll>
          <div className="mb-12 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2.5">
              Solutions
            </p>
            <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy mb-3">
              Built for every use case
            </h2>
          </div>
        </AnimateOnScroll>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((s, i) => (
            <AnimateOnScroll key={s.title} delay={i * 0.1}>
              <div className="group p-7 bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md hover:shadow-black/[0.03] transition-all duration-300 hover:-translate-y-0.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand mb-2">
                  {s.label}
                </p>
                <h3 className="text-[17px] font-bold text-navy mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{s.desc}</p>
                <Link href="#" className="text-[13px] font-semibold text-brand hover:opacity-80 transition">
                  View solution →
                </Link>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
