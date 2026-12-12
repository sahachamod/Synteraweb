"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const presets = [1, 3, 5, 10];

export default function BuyCoffeePage() {
  const [amount, setAmount] = useState(3);
  const [custom, setCustom] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const effectiveAmount = custom ? parseInt(custom, 10) : amount;

  const handleCheckout = async () => {
    if (!effectiveAmount || effectiveAmount < 1) {
      setError("Please select at least 1 coffee");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: effectiveAmount,
          name: name || "Anonymous",
          message,
        }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Failed to create checkout session");
        setLoading(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-navy">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="4" fill="#1a1f36" />
              <path d="M8 10h16v2H8zm0 5h12v2H8zm0 5h14v2H8z" fill="#ff6b35" />
            </svg>
            Syntara Framework
          </Link>
          <Link href="/" className="text-sm text-gray-500 hover:text-navy transition">
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Profile */}
          <div className="text-center mb-10">
            <div className="w-20 h-20 rounded-full bg-navy mx-auto mb-4 flex items-center justify-center text-3xl">
              ☕
            </div>
            <h1 className="text-2xl font-extrabold text-navy mb-2">
              Buy Sahan Chamod a Coffee
            </h1>
            <p className="text-gray-500 text-[15px] leading-relaxed max-w-sm mx-auto">
              Building Syntara Framework — a production-grade, security-first web framework for Rust.
              Your support keeps development going!
            </p>
          </div>

          {/* Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            {/* Amount Selection */}
            <label className="block text-sm font-semibold text-navy mb-3">
              Select amount
            </label>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {presets.map((n) => (
                <button
                  key={n}
                  onClick={() => { setAmount(n); setCustom(""); }}
                  className={`py-3 rounded-lg text-sm font-bold border-2 transition-all ${
                    !custom && amount === n
                      ? "border-brand bg-brand-light text-brand"
                      : "border-gray-200 text-gray-500 hover:border-gray-300"
                  }`}
                >
                  ☕ × {n}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="relative mb-6">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">☕ ×</span>
              <input
                type="number"
                min="1"
                max="100"
                placeholder="Custom"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                className="w-full pl-12 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm text-navy outline-none focus:border-brand transition"
              />
            </div>

            {/* Price Preview */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6 flex items-center justify-between">
              <span className="text-sm text-gray-500">
                {effectiveAmount || 0} coffee{(effectiveAmount || 0) !== 1 ? "s" : ""} × $3.00
              </span>
              <span className="text-lg font-extrabold text-navy">
                ${((effectiveAmount || 0) * 3).toFixed(2)}
              </span>
            </div>

            {/* Name */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-navy mb-1.5">
                Your name <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <input
                type="text"
                placeholder="Anonymous"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-navy outline-none focus:border-brand transition"
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-navy mb-1.5">
                Message <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <textarea
                placeholder="Say something nice..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-navy outline-none focus:border-brand transition resize-none"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              disabled={loading || !effectiveAmount || effectiveAmount < 1}
              className="w-full py-3.5 rounded-lg bg-[#FFDD00] text-[#000000] font-bold text-sm hover:bg-[#FFDD00]/90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </>
              ) : (
                <>☕ Support with ${((effectiveAmount || 0) * 3).toFixed(2)}</>
              )}
            </button>

            {/* Stripe Badge */}
            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-gray-400">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
              </svg>
              Secure payment powered by Stripe
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
