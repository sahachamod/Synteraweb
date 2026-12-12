"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const tools = [
  {
    num: "01",
    title: "Syntara Crypto",
    desc: "18 cryptography modes across 4 categories. NIST-standardized post-quantum algorithms ready for production.",
    features: [
      { label: "Post-Quantum (5 modes)", text: "ML-KEM-1024/768/512 for KEM, ML-DSA-87/65/44 for signatures, SLH-DSA-SHAKE." },
      { label: "Classical (5 modes)", text: "AES-256-GCM + Ed25519, ECDSA P-384, RSA-4096, ChaCha20-Poly1305, X25519." },
      { label: "Hybrid & Advanced (8 modes)", text: "ML-KEM + X25519 dual KEM, ML-DSA + Ed25519 dual signatures, XChaCha20 extended nonce." },
    ],
    mockup: "crypto",
  },
  {
    num: "02",
    title: "Syntara ORM",
    desc: "Multi-driver ORM with support for 100+ databases across 9 categories. Auto-generated connection strings and migrations.",
    features: [
      { label: "9 Database Categories", text: "Relational, NoSQL, Key-Value, Graph, Time-Series, Search, Cloud, Embedded, Legacy." },
      { label: "Auto Configuration", text: "CLI generates connection strings, driver configs, ports, and .env settings automatically." },
      { label: "Migrations & Seeders", text: "Schema migrations, rollbacks, database seeding, and query builder built in." },
    ],
    mockup: "orm",
  },
  {
    num: "03",
    title: "Syntara Infra",
    desc: "30+ infrastructure modes with auto-generated Docker, Terraform, Ansible, and Kubernetes configurations.",
    features: [
      { label: "Full Automation", text: "Docker + Terraform + Ansible stacks, GitOps with ArgoCD, cloud-native Helm charts." },
      { label: "Multi-Cloud", text: "AWS, Azure, GCP, DigitalOcean, OpenStack — with Terraform plans and Ansible playbooks." },
      { label: "Container Orchestration", text: "Kubernetes, K3s, Docker Compose, Podman, Minikube — manifests auto-generated." },
    ],
    mockup: "infra",
  },
  {
    num: "04",
    title: "Syntara CLI",
    desc: "23+ CLI commands, 19 UI components, 15+ CSS frameworks, and full-stack scaffolding with auto-generated security keys.",
    features: [
      { label: "19 UI Components", text: "Button, input, select, datepicker, file upload, tooltip, badge, avatar, spinner, progress, skeleton, and more." },
      { label: "15+ CSS Frameworks", text: "Tailwind, Bootstrap, Bulma, Pico CSS, Sass, UnoCSS, Semantic UI, Primer CSS — selected during project setup." },
      { label: "syntara init", text: "Initialize Syntara in existing projects with the same full selection menus as syntara new — DB, crypto, CSS, infra." },
    ],
    mockup: "cli",
  },
];

function CryptoMockup() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-xs text-gray-400">syntara crypto audit</span>
      </div>
      <div className="p-5 space-y-3">
        {[
          { alg: "ML-KEM-1024", type: "KEM", level: "Level 5", active: true },
          { alg: "ML-DSA-87", type: "Signature", level: "Level 5", active: true },
          { alg: "AES-256-GCM", type: "Cipher", level: "256-bit", active: true },
          { alg: "SLH-DSA-SHAKE", type: "Hash Sig", level: "Level 5", active: false },
        ].map((c) => (
          <div
            key={c.alg}
            className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm ${
              c.active ? "bg-brand-light" : "bg-gray-50"
            }`}
          >
            <div className="flex items-center gap-2">
              {c.active ? (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="8" fill="#ff6b35" />
                  <path d="M5 8l2.5 2.5L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <span className="w-3.5 h-3.5 rounded-full border-2 border-gray-300" />
              )}
              <span className="font-semibold text-navy">{c.alg}</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span>{c.type}</span>
              <span className="px-1.5 py-0.5 bg-white rounded border border-gray-200 font-mono">{c.level}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrmMockup() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-xs text-gray-400">syntara db status</span>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { val: "100+", lbl: "Databases" },
            { val: "9", lbl: "Categories" },
            { val: "48+", lbl: "Templates" },
          ].map((s) => (
            <div key={s.lbl} className="text-center p-3 bg-gray-50 rounded-md">
              <span className="block text-lg font-bold text-brand">{s.val}</span>
              <span className="text-[10px] uppercase tracking-wider text-gray-400">{s.lbl}</span>
            </div>
          ))}
        </div>
        <div className="space-y-1.5">
          {[
            { db: "PostgreSQL", port: "5432", cat: "Relational" },
            { db: "MongoDB", port: "27017", cat: "NoSQL" },
            { db: "Redis", port: "6379", cat: "Key-Value" },
            { db: "Neo4j", port: "7687", cat: "Graph" },
            { db: "InfluxDB", port: "8086", cat: "Time-Series" },
          ].map((d) => (
            <div key={d.db} className="flex items-center justify-between px-3 py-1.5 text-xs rounded bg-gray-50">
              <span className="font-semibold text-navy">{d.db}</span>
              <span className="text-gray-400">:{d.port} &middot; {d.cat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InfraMockup() {
  const steps = [
    { label: "Docker Build", done: true },
    { label: "Terraform Plan", done: true },
    { label: "Ansible Provision", done: true },
    { label: "K8s Deploy", done: false, active: true },
  ];
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-xs text-gray-400">syntara deploy</span>
      </div>
      <div className="p-5 space-y-3">
        {steps.map((s) => (
          <div
            key={s.label}
            className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${
              s.active
                ? "bg-brand-light text-navy"
                : s.done
                ? "text-brand"
                : "text-gray-400"
            }`}
          >
            {s.done ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="8" fill="#ff6b35" />
                <path d="M5 8l2.5 2.5L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <span className="w-4 h-4 rounded-full border-2 border-brand flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              </span>
            )}
            {s.label}
          </div>
        ))}
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mt-2">
          <div
            className="h-full bg-brand rounded-full transition-all duration-1000"
            style={{ width: "75%", animation: "pulse 2s ease-in-out infinite" }}
          />
        </div>
      </div>
    </div>
  );
}

function CliMockup() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-xs text-gray-400">syntara g resource users</span>
      </div>
      <div className="p-5 space-y-2">
        {[
          { file: "src/app/http/controllers/users.rs", type: "Controller" },
          { file: "src/app/models/user.rs", type: "Model" },
          { file: "src/app/services/users.rs", type: "Service" },
          { file: "src/app/http/requests/users.rs", type: "DTO" },
          { file: "database/migrations/..._create_users.rs", type: "Migration" },
          { file: "tests/unit/users.rs", type: "Test" },
        ].map((f) => (
          <div key={f.file} className="flex items-center gap-2 px-3 py-2 rounded-md bg-brand-light text-sm">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="8" fill="#ff6b35" />
              <path d="M5 8l2.5 2.5L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-mono text-xs text-navy truncate">{f.file}</span>
            <span className="ml-auto text-[10px] text-gray-400 shrink-0">{f.type}</span>
          </div>
        ))}
        <div className="pt-2 mt-1 border-t border-gray-100">
          <p className="text-xs text-gray-400">CSS Framework: <span className="text-brand font-semibold">Tailwind CSS</span></p>
          <p className="text-xs text-gray-400 mt-1">15+ options: Tailwind, Bootstrap, Bulma, Pico, Sass, UnoCSS...</p>
        </div>
      </div>
    </div>
  );
}

const mockups: Record<string, React.FC> = {
  crypto: CryptoMockup,
  orm: OrmMockup,
  infra: InfraMockup,
  cli: CliMockup,
};

export default function ToolsShowcase() {
  return (
    <section className="py-20 bg-gray-50" id="tools">
      <div className="max-w-[1180px] mx-auto px-6">
        <AnimateOnScroll>
          <div className="mb-14 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2.5">
              Framework Crates
            </p>
            <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy mb-3">
              Secure, connect, and deploy with confidence
            </h2>
            <p className="text-base text-gray-500 leading-relaxed">
              Five purpose-built Rust crates covering the full application lifecycle — from cryptography to deployment.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="space-y-20">
          {tools.map((tool, idx) => {
            const Mockup = mockups[tool.mockup];
            const reversed = idx % 2 === 1;
            return (
              <div
                key={tool.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  reversed ? "lg:[direction:rtl]" : ""
                }`}
              >
                <AnimateOnScroll direction={reversed ? "right" : "left"}>
                  <div className={reversed ? "lg:[direction:ltr]" : ""}>
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand mb-3 block">
                      {tool.num}
                    </span>
                    <h3 className="text-xl font-extrabold text-navy mb-3">{tool.title}</h3>
                    <p className="text-[15px] text-gray-500 leading-relaxed mb-5">{tool.desc}</p>
                    <ul className="space-y-0 mb-5">
                      {tool.features.map((f, fi) => (
                        <li key={f.label} className="flex gap-4 py-3 border-b border-gray-200 last:border-0">
                          <span className="text-xs font-bold text-brand shrink-0 mt-0.5">
                            {fi + 1}/3
                          </span>
                          <div>
                            <strong className="block text-sm text-navy mb-0.5">{f.label}</strong>
                            <span className="text-[13px] text-gray-500">{f.text}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/docs"
                      className="inline-flex items-center px-5 py-2 text-[13px] font-semibold rounded-md border border-gray-300 text-navy hover:border-navy transition"
                    >
                      Learn more →
                    </Link>
                  </div>
                </AnimateOnScroll>
                <AnimateOnScroll direction={reversed ? "left" : "right"} delay={0.15}>
                  <div className={reversed ? "lg:[direction:ltr]" : ""}>
                    <Mockup />
                  </div>
                </AnimateOnScroll>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
