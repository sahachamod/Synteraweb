import Link from "next/link";

const quickLinks = [
  { title: "Installation", desc: "Install Syntara CLI on Linux, macOS, or Windows", href: "/docs/installation", icon: "📦" },
  { title: "First Project", desc: "Build your first Rust API in under 5 minutes", href: "/docs/first-project", icon: "🚀" },
  { title: "CLI Reference", desc: "All 21 commands with every flag and subcommand", href: "/docs/cli", icon: "⌨️" },
  { title: "Cryptography", desc: "18 crypto modes — post-quantum, classical, hybrid, advanced", href: "/docs/features/di", icon: "🔐" },
  { title: "Database", desc: "100+ databases across 9 categories with auto-config", href: "/docs/features/microservices", icon: "🗄️" },
  { title: "CSS & UI", desc: "15+ CSS frameworks, 19 pre-designed UI components", href: "/docs/features/auth", icon: "🎨" },
];

export default function DocsIndex() {
  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">
          Syntara Framework Documentation
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
          A production-grade, security-first full-stack web framework for Rust.
          100+ databases, 18 crypto modes, 15+ CSS frameworks, 30+ infrastructure modes, 19 UI components, and an intuitive developer experience.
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
          <code>$ curl -sSf https://raw.githubusercontent.com/sahachamod/Syntera/main/install.sh | sh</code>
        </div>
        <div className="bg-[#0d1117] rounded-md p-4 font-mono text-[13px] text-gray-300 mb-3">
          <code>$ syntara new my-app{"\n"}  <span className="text-gray-500"># Interactive: choose DB (100+), crypto (18), CSS (15+), infra (30+)</span></code>
        </div>
        <div className="bg-[#0d1117] rounded-md p-4 font-mono text-[13px] text-gray-300">
          <code>$ cd my-app && syntara serve</code>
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
