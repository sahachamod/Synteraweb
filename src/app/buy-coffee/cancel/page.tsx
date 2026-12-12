"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CancelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center"
      >
        <div className="w-20 h-20 rounded-full bg-gray-100 mx-auto mb-6 flex items-center justify-center text-4xl">
          ☕
        </div>
        <h1 className="text-2xl font-extrabold text-navy mb-3">No worries!</h1>
        <p className="text-gray-500 text-[15px] leading-relaxed mb-8">
          The payment was cancelled. You can always come back if you&apos;d like to support
          Syntara Framework in the future.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/buy-coffee"
            className="px-6 py-2.5 text-sm font-semibold rounded-md bg-[#FFDD00] text-[#000000] hover:bg-[#FFDD00]/90 transition"
          >
            Try Again
          </Link>
          <Link
            href="/"
            className="px-6 py-2.5 text-sm font-semibold rounded-md border border-gray-300 text-navy hover:border-navy transition"
          >
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
