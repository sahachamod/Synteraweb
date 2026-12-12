"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const products = [
  {
    group: "Core",
    items: [
      { name: "syntara-core", desc: "Axum HTTP, JWT auth, RBAC, rate limiting" },
      { name: "syntara-crypto", desc: "ML-KEM, ML-DSA, SLH-DSA, AES, ChaCha20, Ed25519" },
      { name: "syntara-orm", desc: "100+ databases, 9 categories, migrations" },
    ],
  },
  {
    group: "Tooling",
    items: [
      { name: "syntara-cli", desc: "23+ commands, 19 UI components, 15+ CSS frameworks" },
      { name: "syntara-macros", desc: "#[controller], #[model], derive macros" },
    ],
  },
  {
    group: "Infrastructure",
    items: [
      { name: "Docker & K8s", desc: "Auto-generated Dockerfile and manifests" },
      { name: "Terraform", desc: "Cloud infrastructure provisioning" },
      { name: "Ansible", desc: "Security hardening and deployment" },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement */}
      <div className="bg-navy text-white text-center text-[13px] py-2.5 px-4">
        <span className="opacity-80">Syntara Framework v0.2.0 — 100+ databases, 18 crypto modes, 15+ CSS frameworks, 19 UI components.</span>
        <Link href="https://github.com/sahachamod/Syntera" target="_blank" rel="noopener noreferrer" className="text-brand font-semibold ml-2 hover:underline">
          View on GitHub →
        </Link>
      </div>

      {/* Header */}
      <header
        className={`sticky top-0 z-50 bg-white border-b transition-shadow duration-200 ${
          scrolled ? "border-gray-200 shadow-sm" : "border-gray-100"
        }`}
      >
        <div className="max-w-[1180px] mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-navy shrink-0">
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="4" fill="#1a1f36" />
              <path d="M8 10h16v2H8zm0 5h12v2H8zm0 5h14v2H8z" fill="#ff6b35" />
            </svg>
            Syntara Framework
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 ml-8">
            <div className="relative group">
              <button className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-500 rounded-md hover:text-navy hover:bg-gray-50 transition">
                Products
                <svg width="10" height="6" viewBox="0 0 10 6" className="transition-transform group-hover:rotate-180">
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </button>
              <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 absolute top-full left-0 pt-2">
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg shadow-black/[0.06] p-6 min-w-[580px] grid grid-cols-3 gap-6">
                  {products.map((col) => (
                    <div key={col.group}>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3 px-3">
                        {col.group}
                      </h4>
                      {col.items.map((item) => (
                        <Link
                          key={item.name}
                          href="/docs"
                          className="block px-3 py-2 rounded-md text-sm font-medium text-navy hover:bg-gray-50 transition"
                        >
                          {item.name}
                          <span className="block text-xs font-normal text-gray-400 mt-0.5">
                            {item.desc}
                          </span>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Link href="#solutions" className="px-3 py-2 text-sm font-medium text-gray-500 rounded-md hover:text-navy hover:bg-gray-50 transition">
              Solutions
            </Link>
            <Link href="/docs" className="px-3 py-2 text-sm font-medium text-gray-500 rounded-md hover:text-navy hover:bg-gray-50 transition">
              Documentation
            </Link>
            <Link href="https://github.com/sahachamod/Syntera" target="_blank" rel="noopener noreferrer" className="px-3 py-2 text-sm font-medium text-gray-500 rounded-md hover:text-navy hover:bg-gray-50 transition">
              GitHub
            </Link>
          </nav>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/buy-coffee"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-semibold rounded-md bg-[#FFDD00] text-[#000000] hover:bg-[#FFDD00]/90 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 11h14v2H5z" fill="#000"/>
                <path d="M7 7c0-1 .5-3 5-3s5 2 5 3v1H7V7z" fill="#000"/>
                <path d="M6 13l1 7h10l1-7" stroke="#000" strokeWidth="1.5" fill="none"/>
                <path d="M19 11h2a2 2 0 010 4h-2" stroke="#000" strokeWidth="1.5" fill="none"/>
              </svg>
              Buy me a coffee
            </Link>
            <Link href="/docs/installation" className="px-4 py-2 text-sm font-semibold rounded-md border border-gray-300 text-navy bg-white hover:bg-gray-50 transition">
              Install
            </Link>
            <Link href="/docs" className="px-4 py-2 text-sm font-semibold rounded-md bg-brand text-white hover:bg-brand-hover transition">
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-[22px] h-[2px] bg-navy rounded transition-all ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-[22px] h-[2px] bg-navy rounded transition-all ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-[22px] h-[2px] bg-navy rounded transition-all ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[104px] bg-white z-40 overflow-y-auto">
          <nav className="p-6 flex flex-col gap-3">
            {[
              { label: "Products", href: "#products" },
              { label: "Solutions", href: "#solutions" },
              { label: "Documentation", href: "/docs" },
              { label: "GitHub", href: "https://github.com/sahachamod/Syntera" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-base font-medium text-gray-500 py-2"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <hr className="border-gray-200 my-2" />
            <Link
              href="/buy-coffee"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#FFDD00] text-[#000000]"
            >
              ☕ Buy me a coffee
            </Link>
            <Link href="/docs" className="mt-1 text-center px-5 py-2.5 text-sm font-semibold rounded-md bg-brand text-white">
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
