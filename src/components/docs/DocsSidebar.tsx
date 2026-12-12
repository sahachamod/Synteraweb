"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const sections = [
  {
    title: "Getting Started",
    items: [
      { label: "Introduction", href: "/docs" },
      { label: "Installation", href: "/docs/installation" },
      { label: "First Project", href: "/docs/first-project" },
    ],
  },
  {
    title: "CLI Reference",
    items: [
      { label: "Overview", href: "/docs/cli" },
      { label: "Commands", href: "/docs/cli/commands" },
      { label: "Generators", href: "/docs/cli/generators" },
      { label: "Configuration", href: "/docs/cli/config" },
    ],
  },
  {
    title: "Core Concepts",
    items: [
      { label: "Routing", href: "/docs/modules" },
      { label: "Controllers", href: "/docs/controllers" },
      { label: "Models", href: "/docs/interceptors" },
      { label: "Middleware", href: "/docs/middleware" },
      { label: "Guards", href: "/docs/guards" },
      { label: "Services", href: "/docs/providers" },
    ],
  },
  {
    title: "Cryptography",
    items: [
      { label: "Post-Quantum", href: "/docs/features/di" },
      { label: "Classical", href: "/docs/features/graphql" },
      { label: "Hybrid", href: "/docs/features/websockets" },
    ],
  },
  {
    title: "Database",
    items: [
      { label: "ORM", href: "/docs/features/microservices" },
      { label: "Migrations", href: "/docs/features/auth" },
      { label: "Query Builder", href: "/docs/features/database" },
    ],
  },
  {
    title: "Infrastructure",
    items: [
      { label: "Docker", href: "/docs/features/validation" },
      { label: "Terraform", href: "/docs/features/caching" },
    ],
  },
  {
    title: "Advanced",
    items: [
      { label: "Testing", href: "/docs/testing" },
      { label: "Debugging", href: "/docs/debugging" },
      { label: "Performance", href: "/docs/performance" },
      { label: "Deployment", href: "/docs/deployment" },
    ],
  },
];

export default function DocsSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-gray-200 h-[calc(100vh-64px)] sticky top-16 overflow-y-auto py-6 px-4 hidden lg:block">
      <nav className="space-y-6">
        {sections.map((section) => (
          <div key={section.title}>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2 px-3">
              {section.title}
            </h4>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-3 py-1.5 text-[13px] rounded-md transition-colors ${
                      pathname === item.href
                        ? "bg-brand-light text-brand font-semibold"
                        : "text-gray-500 hover:text-navy hover:bg-gray-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
