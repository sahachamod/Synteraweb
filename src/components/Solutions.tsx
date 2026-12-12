"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const solutions = [
  {
    label: "Cryptography",
    title: "Post-Quantum Security",
    desc: "18 crypto modes — ML-KEM-1024, ML-DSA-87, SLH-DSA, AES-256-GCM, ChaCha20, Ed25519 — across post-quantum, classical, hybrid, and advanced categories.",
  },
  {
    label: "Data",
    title: "Multi-Database Architecture",
    desc: "100+ databases across 9 categories with auto-generated connection strings, driver configs, pool management, and migration tooling.",
  },
  {
    label: "Infrastructure",
    title: "Cloud-Native Deployment",
    desc: "30+ infrastructure modes with auto-generated Docker, Terraform, Ansible, and Kubernetes configs. One command to deploy anywhere.",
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
                <Link href="/docs" className="text-[13px] font-semibold text-brand hover:opacity-80 transition">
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
