"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "Syntera Frame's modular approach made it incredibly easy to migrate our monolith to microservices without rewriting everything.",
    name: "Alex Kim",
    role: "CTO, NovaSoft",
    initials: "AK",
  },
  {
    quote: "The developer experience is unmatched. Dependency injection, decorators, and the CLI tooling make our teams incredibly productive.",
    name: "Sam Rivera",
    role: "Lead Engineer, Orbitra",
    initials: "SR",
  },
  {
    quote: "We evaluated multiple frameworks and Syntera Frame was the clear winner for our enterprise needs. The TypeScript-first approach sealed it.",
    name: "Morgan Patel",
    role: "Director of Engineering, DataPulse",
    initials: "MP",
  },
  {
    quote: "Moving to Syntera Frame cut our onboarding time for new developers from weeks to days. The conventions are intuitive and well-documented.",
    name: "Jordan Lee",
    role: "Engineering Manager, CloudBridge",
    initials: "JL",
  },
];

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2.5">
            Testimonials
          </p>
          <h2 className="text-[1.875rem] font-extrabold leading-tight tracking-tight text-navy">
            Built for teams that ship
          </h2>
        </div>

        <div className="max-w-2xl mx-auto text-center relative min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <blockquote className="text-lg text-gray-600 leading-relaxed mb-6 italic">
                &ldquo;{testimonials[current].quote}&rdquo;
              </blockquote>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-light text-brand font-bold text-sm flex items-center justify-center">
                  {testimonials[current].initials}
                </div>
                <div className="text-left">
                  <strong className="block text-sm text-navy">
                    {testimonials[current].name}
                  </strong>
                  <span className="text-[13px] text-gray-400">
                    {testimonials[current].role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-6 bg-brand"
                  : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Show testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
