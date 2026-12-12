"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const courses = [
  { icon: "🦀", title: "Rust Fundamentals", meta: "Controllers, routes & prelude" },
  { icon: "🔐", title: "Post-Quantum Crypto", meta: "18 modes — ML-KEM, ML-DSA, SLH-DSA, hybrid" },
  { icon: "🗄", title: "Database Mastery", meta: "100+ databases, 9 categories, ORM & migrations" },
  { icon: "🎨", title: "CSS & UI Components", meta: "15+ CSS frameworks, 19 UI components" },
  { icon: "☁", title: "DevOps & Infrastructure", meta: "30+ modes — Docker, Terraform, K8s, Ansible" },
];

export default function Courses() {
  return (
    <section className="py-20" id="courses">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Code preview */}
          <AnimateOnScroll direction="left">
            <div className="rounded-lg border border-gray-200 overflow-hidden bg-navy shadow-lg shadow-navy/10">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-navy-dark border-b border-white/[0.08]">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <span className="ml-2 text-xs text-white/40">src/routes/api.rs</span>
              </div>
              <pre className="p-5 text-[13px] leading-7 text-white/85 overflow-x-auto font-mono">
                <code>
<span className="text-purple-300">use</span> <span className="text-blue-300">syntara_core</span>::<span className="text-blue-300">prelude</span>::<span className="text-yellow-300">*</span>;
{"\n"}<span className="text-purple-300">use</span> <span className="text-blue-300">syntara_crypto</span>::<span className="text-blue-300">pqc</span>::{`{`}<span className="text-blue-300">PqcKem</span>, <span className="text-blue-300">PqcSigner</span>{`}`};
{"\n"}
{"\n"}<span className="text-purple-300">pub fn</span> <span className="text-blue-300">api_routes</span>() -&gt; <span className="text-blue-300">Router</span>&lt;<span className="text-blue-300">AppState</span>&gt; {`{`}
{"\n"}{"  "}<span className="text-blue-300">Router</span>::<span className="text-yellow-300">new</span>()
{"\n"}{"    "}.route(<span className="text-green-300">&quot;/users&quot;</span>, <span className="text-blue-300">get</span>(list_users))
{"\n"}{"    "}.route(<span className="text-green-300">&quot;/users&quot;</span>, <span className="text-blue-300">post</span>(create_user))
{"\n"}{"    "}.route(<span className="text-green-300">&quot;/users/:id&quot;</span>, <span className="text-blue-300">put</span>(update_user))
{"\n"}{"    "}.route(<span className="text-green-300">&quot;/users/:id&quot;</span>, <span className="text-blue-300">delete</span>(delete_user))
{"\n"}{`}`}
                </code>
              </pre>
            </div>
          </AnimateOnScroll>

          {/* Courses list */}
          <AnimateOnScroll direction="right">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2.5">
                Learn
              </p>
              <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy mb-3">
                Elegant Rust, Productive DX
              </h2>
              <p className="text-base text-gray-500 leading-relaxed mb-6">
                Build your application with clean, well-structured Rust code. Master the framework through official documentation and guides.
              </p>

              <div className="space-y-3 mb-6">
                {courses.map((c) => (
                  <Link
                    key={c.title}
                    href="/docs"
                    className="group flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all duration-200 hover:translate-x-1"
                  >
                    <div className="w-11 h-11 flex items-center justify-center bg-brand-light rounded-lg text-lg shrink-0">
                      {c.icon}
                    </div>
                    <div>
                      <strong className="block text-sm text-navy">{c.title}</strong>
                      <span className="text-xs text-gray-400">{c.meta}</span>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                href="/docs"
                className="inline-flex w-full items-center justify-center px-6 py-2.5 text-sm font-semibold rounded-md bg-brand text-white hover:bg-brand-hover transition"
              >
                Browse Documentation →
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
