"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const stories = [
  {
    label: "Financial Services",
    title: "How CloudBridge reduced API latency by 60% with Syntera Frame",
    desc: "CloudBridge migrated their payment processing backend from a legacy monolith to Syntera Frame microservices, achieving sub-10ms response times.",
  },
  {
    label: "Healthcare",
    title: "NovaSoft built a HIPAA-compliant platform in 12 weeks",
    desc: "Using Syntera Frame's guard system and middleware pipeline, NovaSoft delivered a compliant patient data platform ahead of schedule.",
  },
  {
    label: "E-Commerce",
    title: "DataPulse handles 100K concurrent connections with WebSockets",
    desc: "DataPulse built their real-time inventory tracking system on Syntera Frame's WebSocket gateways with zero downtime deployments.",
  },
];

export default function CustomerStories() {
  return (
    <section className="py-20 bg-gray-50" id="resources">
      <div className="max-w-[1180px] mx-auto px-6">
        <AnimateOnScroll>
          <div className="mb-12 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2.5">
              Customer Stories
            </p>
            <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy">
              See how teams build with Syntera Frame
            </h2>
          </div>
        </AnimateOnScroll>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stories.map((s, i) => (
            <AnimateOnScroll key={s.title} delay={i * 0.1}>
              <article className="group p-7 bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md hover:shadow-black/[0.03] transition-all duration-300 hover:-translate-y-0.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand mb-2">
                  {s.label}
                </p>
                <h3 className="text-[17px] font-bold text-navy mb-2.5 leading-snug">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{s.desc}</p>
                <Link href="#" className="text-[13px] font-semibold text-brand hover:opacity-80 transition">
                  Read story →
                </Link>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
