import Link from "next/link";

const quickLinks = [
  { title: "Installation", desc: "Set up Syntera Frame in your environment", href: "/docs/installation", icon: "📦" },
  { title: "First Project", desc: "Build your first API in under 5 minutes", href: "/docs/first-project", icon: "🚀" },
  { title: "CLI Reference", desc: "Complete CLI commands and options", href: "/docs/cli", icon: "⌨️" },
  { title: "Debugging", desc: "Debug and troubleshoot your applications", href: "/docs/debugging", icon: "🔍" },
  { title: "Features", desc: "Explore all framework capabilities", href: "/docs/features/di", icon: "⚡" },
  { title: "Deployment", desc: "Ship to production with confidence", href: "/docs/deployment", icon: "☁️" },
];

export default function DocsIndex() {
  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">
          Syntera Frame Documentation
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
          Everything you need to build efficient, scalable server-side applications with Syntera Frame.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-12">
        {quickLinks.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            className="group flex items-start gap-4 p-5 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all"
          >
            <span className="text-2xl">{link.icon}</span>
            <div>
              <h3 className="text-sm font-bold text-navy mb-1 group-hover:text-brand transition-colors">
                {link.title}
              </h3>
              <p className="text-[13px] text-gray-400">{link.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
        <h2 className="text-lg font-bold text-navy mb-2">Quick Install</h2>
        <div className="bg-[#0d1117] rounded-md p-4 font-mono text-[13px] text-gray-300 mb-3">
          <code>$ npm i -g @syntera/cli</code>
        </div>
        <div className="bg-[#0d1117] rounded-md p-4 font-mono text-[13px] text-gray-300">
          <code>$ syntera new my-app</code>
        </div>
        <p className="text-sm text-gray-500 mt-3">
          Need more options?{" "}
          <Link href="/docs/installation" className="text-brand font-semibold hover:underline">
            See the full installation guide →
          </Link>
        </p>
      </div>
    </div>
  );
}
