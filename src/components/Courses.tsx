"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const courses = [
  { icon: "★", title: "Fundamentals", meta: "80 lessons · 5 hours" },
  { icon: "⚙", title: "Advanced Architecture", meta: "21 lessons · 2.5 hours" },
  { icon: "🔐", title: "Auth & Authorization", meta: "19 lessons · 2 hours" },
  { icon: "☁", title: "Microservices", meta: "20 lessons · 2 hours" },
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
                <span className="ml-2 text-xs text-white/40">app.controller.ts</span>
              </div>
              <pre className="p-5 text-[13px] leading-7 text-white/85 overflow-x-auto font-mono">
                <code>
<span className="text-purple-300">import</span> {`{ Controller, Get, Post, Body }`} <span className="text-purple-300">from</span> <span className="text-green-300">&apos;@syntera/core&apos;</span>;
{"\n"}<span className="text-purple-300">import</span> {`{ AppService }`} <span className="text-purple-300">from</span> <span className="text-green-300">&apos;./app.service&apos;</span>;
{"\n"}
{"\n"}<span className="text-yellow-300">@Controller</span>(<span className="text-green-300">&apos;users&apos;</span>)
{"\n"}<span className="text-purple-300">export class</span> <span className="text-blue-300">UserController</span> {`{`}
{"\n"}{"  "}<span className="text-purple-300">constructor</span>(<span className="text-purple-300">private readonly</span> svc: <span className="text-blue-300">AppService</span>) {`{}`}
{"\n"}
{"\n"}{"  "}<span className="text-yellow-300">@Get</span>()
{"\n"}{"  "}findAll() {`{`}
{"\n"}{"    "}<span className="text-purple-300">return</span> <span className="text-purple-300">this</span>.svc.findAll();
{"\n"}{"  "}{`}`}
{"\n"}
{"\n"}{"  "}<span className="text-yellow-300">@Post</span>()
{"\n"}{"  "}create(<span className="text-yellow-300">@Body</span>() data: <span className="text-blue-300">CreateUserDto</span>) {`{`}
{"\n"}{"    "}<span className="text-purple-300">return</span> <span className="text-purple-300">this</span>.svc.create(data);
{"\n"}{"  "}{`}`}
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
                Elegant &amp; intuitive syntax
              </h2>
              <p className="text-base text-gray-500 leading-relaxed mb-6">
                Build your application with clean, well-structured code. Master the framework through official courses.
              </p>

              <div className="space-y-3 mb-6">
                {courses.map((c) => (
                  <Link
                    key={c.title}
                    href="#"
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
                href="#"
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
