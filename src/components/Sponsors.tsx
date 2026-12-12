"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const tiers = [
  {
    label: "Principal Sponsors",
    size: "large" as const,
    names: ["CloudBridge", "Nexion", "ZenithAI", "TechVault"],
  },
  {
    label: "Gold Sponsors",
    size: "medium" as const,
    names: ["DataPulse", "Orbitra", "NovaSoft", "Acme Corp", "FrameWorks Inc"],
  },
  {
    label: "Silver Sponsors",
    size: "small" as const,
    names: ["DevStack", "CodeNest", "BuildOps"],
  },
];

const sizeClasses = {
  large: "px-8 py-5 text-sm",
  medium: "px-6 py-4 text-[13px]",
  small: "px-5 py-3 text-xs",
};

export default function Sponsors() {
  return (
    <section className="py-20" id="sponsors">
      <div className="max-w-[1180px] mx-auto px-6">
        <AnimateOnScroll>
          <div className="text-center mb-12 max-w-lg mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2.5">
              Open Source
            </p>
            <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy mb-3">
              Let&apos;s build together
            </h2>
            <p className="text-base text-gray-500 leading-relaxed">
              Syntera Frame is an open-source project. It grows thanks to the sponsors and support by the amazing community.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="max-w-3xl mx-auto space-y-10">
          {tiers.map((tier, ti) => (
            <AnimateOnScroll key={tier.label} delay={ti * 0.1}>
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-4 text-center">
                  {tier.label}
                </h4>
                <div className="flex flex-wrap justify-center gap-3">
                  {tier.names.map((name) => (
                    <div
                      key={name}
                      className={`font-bold text-gray-400 uppercase tracking-wider border border-gray-200 rounded-lg bg-white hover:border-gray-300 hover:text-gray-500 transition ${sizeClasses[tier.size]}`}
                    >
                      {name}
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll>
          <div className="text-center mt-10">
            <Link
              href="#"
              className="inline-flex items-center px-6 py-2.5 text-sm font-semibold rounded-md bg-brand text-white hover:bg-brand-hover transition"
            >
              Become a Sponsor
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
