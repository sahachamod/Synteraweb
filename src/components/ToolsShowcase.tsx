"use client";

import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

const tools = [
  {
    num: "01",
    title: "Syntera Observe",
    desc: "Real-time application monitoring and observability platform built for Syntera Frame applications.",
    features: [
      { label: "Auto-Instrumented Telemetry", text: "Zero-config tracing, metrics, and logging out of the box." },
      { label: "Error Monitoring", text: "Catch and diagnose errors before your users notice them." },
      { label: "Performance Insights", text: "Deep performance analytics with actionable recommendations." },
    ],
    mockup: "observe",
  },
  {
    num: "02",
    title: "Syntera Devtools",
    desc: "Interactive development companion with visual module inspection and real-time debugging.",
    features: [
      { label: "Graph Explorer", text: "Visualize your application's dependency graph in real time." },
      { label: "Code Playground", text: "Test endpoints and services interactively without leaving the IDE." },
      { label: "CI/CD Integration", text: "Built-in hooks for seamless pipeline integration and testing." },
    ],
    mockup: "devtools",
  },
  {
    num: "03",
    title: "Syntera Deploy",
    desc: "One-click deployment platform optimized for Syntera Frame applications. Ship with confidence.",
    features: [
      { label: "One-Click Deploy", text: "Push to production in seconds with zero-downtime deployments." },
      { label: "Log Streaming", text: "Real-time log aggregation and intelligent search across instances." },
      { label: "Auto Scaling", text: "Intelligent scaling policies that adapt to your traffic patterns." },
    ],
    mockup: "deploy",
  },
];

function ObserveMockup() {
  const bars = [40, 65, 85, 55, 70, 45, 60, 90];
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-xs text-gray-400">Syntera Observe</span>
      </div>
      <div className="p-5">
        <div className="flex items-end gap-1.5 h-28 mb-4">
          {bars.map((h, i) => (
            <div
              key={i}
              className={`flex-1 rounded-sm transition-all duration-500 ${
                i === 2 ? "bg-brand" : "bg-brand/20 hover:bg-brand/40"
              }`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { val: "99.9%", lbl: "Uptime" },
            { val: "12ms", lbl: "Avg Response" },
            { val: "0", lbl: "Errors" },
          ].map((s) => (
            <div key={s.lbl} className="text-center p-3 bg-gray-50 rounded-md">
              <span className="block text-lg font-bold text-brand">{s.val}</span>
              <span className="text-[10px] uppercase tracking-wider text-gray-400">{s.lbl}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DevtoolsMockup() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-xs text-gray-400">Syntera Devtools</span>
      </div>
      <div className="p-5 relative h-52">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 200">
          <line x1="150" y1="100" x2="60" y2="40" stroke="#ff6b35" strokeWidth="1.2" opacity="0.25" />
          <line x1="150" y1="100" x2="240" y2="40" stroke="#ff6b35" strokeWidth="1.2" opacity="0.25" />
          <line x1="150" y1="100" x2="60" y2="160" stroke="#ff6b35" strokeWidth="1.2" opacity="0.25" />
          <line x1="150" y1="100" x2="240" y2="160" stroke="#ff6b35" strokeWidth="1.2" opacity="0.25" />
        </svg>
        {[
          { label: "App", cls: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-brand text-brand" },
          { label: "Auth", cls: "top-[8%] left-[10%]" },
          { label: "Users", cls: "top-[8%] right-[10%]" },
          { label: "DB", cls: "bottom-[8%] left-[10%]" },
          { label: "Cache", cls: "bottom-[8%] right-[10%]" },
        ].map((n) => (
          <div
            key={n.label}
            className={`absolute px-3 py-1.5 bg-white border border-gray-200 rounded-md text-xs font-semibold z-10 shadow-sm ${n.cls}`}
          >
            {n.label}
          </div>
        ))}
      </div>
    </div>
  );
}

function DeployMockup() {
  const steps = [
    { label: "Build", done: true },
    { label: "Test", done: true },
    { label: "Stage", done: true },
    { label: "Deploy", done: false, active: true },
  ];
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-xs text-gray-400">Syntera Deploy</span>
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

const mockups: Record<string, React.FC> = {
  observe: ObserveMockup,
  devtools: DevtoolsMockup,
  deploy: DeployMockup,
};

export default function ToolsShowcase() {
  return (
    <section className="py-20 bg-gray-50" id="tools">
      <div className="max-w-[1180px] mx-auto px-6">
        <AnimateOnScroll>
          <div className="mb-14 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2.5">
              Developer Tools
            </p>
            <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy mb-3">
              Build, debug, monitor, and deploy with confidence
            </h2>
            <p className="text-base text-gray-500 leading-relaxed">
              Everything you need across the full application lifecycle, from development to production.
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
                      href="#"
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
