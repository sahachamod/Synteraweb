"use client";

import Link from "next/link";

const columns = [
  {
    title: "Framework",
    links: [
      { label: "syntara-core", href: "/docs" },
      { label: "syntara-crypto", href: "/docs" },
      { label: "syntara-orm", href: "/docs" },
      { label: "syntara-macros", href: "/docs" },
      { label: "syntara-cli", href: "/docs/cli" },
    ],
  },
  {
    title: "Infrastructure",
    links: [
      { label: "Docker", href: "/docs" },
      { label: "Terraform", href: "/docs" },
      { label: "Ansible", href: "/docs" },
      { label: "Kubernetes", href: "/docs" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Installation", href: "/docs/installation" },
      { label: "CLI Reference", href: "/docs/cli" },
      { label: "GitHub", href: "https://github.com/sahachamod/Syntera" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Contributing", href: "https://github.com/sahachamod/Syntera" },
      { label: "Issues", href: "https://github.com/sahachamod/Syntera/issues" },
      { label: "Releases", href: "https://github.com/sahachamod/Syntera/releases" },
      { label: "License (MIT)", href: "https://github.com/sahachamod/Syntera/blob/main/LICENSE" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 pt-14">
      <div className="max-w-[1180px] mx-auto px-6">
        {/* Newsletter */}
        <div className="text-center mb-14 pb-14 border-b border-gray-200">
          <h3 className="text-xl font-bold text-navy mb-2">Stay in the loop</h3>
          <p className="text-sm text-gray-500 mb-5">Get the latest Syntara Framework news, updates, and community highlights.</p>
          <form className="flex gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-md bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-brand transition"
            />
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold rounded-md bg-brand text-white hover:bg-brand-hover transition shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-navy mb-3">
              <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="4" fill="#1a1f36" />
                <path d="M8 10h16v2H8zm0 5h12v2H8zm0 5h14v2H8z" fill="#ff6b35" />
              </svg>
              Syntara Framework
            </Link>
            <p className="text-[13px] text-gray-400 leading-relaxed mb-4 max-w-[260px]">
              A production-grade, security-first full-stack web framework
              for Rust. Post-quantum crypto, 100+ databases, 30+ infra modes.
            </p>
            <div className="flex gap-4">
              <Link href="https://github.com/sahachamod/Syntera" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-navy transition" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-navy transition" aria-label="X">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-navy transition" aria-label="Discord">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z" />
                </svg>
              </Link>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-navy mb-3.5">
                {col.title}
              </h4>
              <div className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-[13px] text-gray-500 hover:text-brand transition"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between py-5 border-t border-gray-200 gap-4">
          <p className="text-xs text-gray-400">
            © 2024–2026 Syntara Framework. Released under the MIT License.
          </p>
          <p className="text-xs text-gray-400">
            Developed by{" "}
            <Link href="https://github.com/sahachamod" target="_blank" rel="noopener noreferrer" className="font-semibold text-navy hover:text-brand transition">
              Sahan Chamod
            </Link>
          </p>
          <div className="flex gap-5">
            <Link href="#" className="text-xs text-gray-400 hover:text-navy transition">Privacy Policy</Link>
            <Link href="#" className="text-xs text-gray-400 hover:text-navy transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
