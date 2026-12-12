"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center"
      >
        <div className="w-20 h-20 rounded-full bg-green-100 mx-auto mb-6 flex items-center justify-center text-4xl">
          🎉
        </div>
        <h1 className="text-2xl font-extrabold text-navy mb-3">Thank You!</h1>
        <p className="text-gray-500 text-[15px] leading-relaxed mb-8">
          Your support means the world! The coffee will fuel more features,
          better documentation, and continued development of Syntara Framework.
        </p>
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-8">
          <p className="text-sm text-gray-500">
            Payment confirmed. A receipt has been sent to your email by Stripe.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-2.5 text-sm font-semibold rounded-md bg-navy text-white hover:bg-navy-light transition"
          >
            Back to Home
          </Link>
          <Link
            href="/docs"
            className="px-6 py-2.5 text-sm font-semibold rounded-md border border-gray-300 text-navy hover:border-navy transition"
          >
            Read the Docs
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
