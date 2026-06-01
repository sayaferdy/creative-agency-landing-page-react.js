"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What is your creative agency about?",
    answer:
      "We are a creative agency focused on web development, branding, and digital experiences using modern technologies.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We use React, Next.js, Tailwind CSS, and Framer Motion to build modern websites.",
  },
  {
    question: "Do you build backend too?",
    answer:
      "Currently we focus on frontend development, but backend integration can be added if needed.",
  },
  {
    question: "Can I request a custom website?",
    answer:
      "Yes, we accept custom website projects tailored to your needs.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full py-24 px-4">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">

        {/* LEFT - STICKY IMAGE */}
        <div className="w-full lg:w-1/2">
          <div className="lg:sticky lg:top-24">
            <div className="rounded-2xl overflow-hidden shadow-lg">

              <Image
                src="/images/faq.jpg"
                alt="FAQ illustration"
                width={800}
                height={600}
                className="w-full h-[400px] object-cover"
              />

            </div>
          </div>
        </div>

        {/* RIGHT - FAQ */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl font-bold mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggle(index)}
                    className="w-full flex justify-between items-center p-5 text-left font-medium hover:bg-gray-50 transition"
                  >
                    <span>{item.question}</span>
                    <span className="text-2xl">{isOpen ? "−" : "+"}</span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className="px-5 pb-5 text-gray-600"
                      >
                        {item.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}