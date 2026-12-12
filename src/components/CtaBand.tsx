"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CtaBand() {
  return (
    <section className="bg-navy text-white py-16 text-center overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[1.75rem] font-extrabold mb-2.5"
        >
          Start building with Syntera Frame
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-base opacity-70 mb-7"
        >
          Join thousands of developers and teams building production-ready
          applications.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex gap-3 justify-center flex-wrap"
        >
          <Link
            href="#"
            className="inline-flex items-center px-6 py-2.5 text-sm font-semibold rounded-md bg-white text-navy hover:bg-gray-100 transition"
          >
            Get Started →
          </Link>
          <Link
            href="#"
            className="inline-flex items-center px-6 py-2.5 text-sm font-semibold rounded-md border border-white/40 text-white hover:border-white transition"
          >
            Contact Us →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
