"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

export default function Testimonials() {
  const testimonials = useMemo(
    () => [
      {
        name: "Alya Putri",
        company: "Nova Startup",
        role: "Founder",
        rating: 5,
        text: "CreativeFlow helped us build a modern website that increased our conversions significantly."
      },
      {
        name: "Budi Santoso",
        company: "Bright Labs",
        role: "Product Manager",
        rating: 5,
        text: "Great design sense and fast execution. The experience felt very premium and structured."
      },
      {
        name: "Siti Rahayu",
        company: "Rahayu Group",
        role: "Business Owner",
        rating: 5,
        text: "Our brand identity now looks professional, consistent, and much more trustworthy."
      },
      {
        name: "Michael Tan",
        company: "Studio Pixel",
        role: "CEO",
        rating: 5,
        text: "They deliver not just design, but real business impact. Truly top-tier agency work."
      }
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const x = useMotionValue(0);
  const containerRef = useRef(null);

  const CARD_WIDTH = 340;
  const GAP = 16;

  const total = testimonials.length;

  // AUTOPLAY + PROGRESS FEEL
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(interval);
  }, [total]);

  // ANIMATE TRACK
  useEffect(() => {
    animate(x, -index * (CARD_WIDTH + GAP), {
      type: "spring",
      stiffness: 90,
      damping: 20
    });
  }, [index, x]);

  // DRAG HANDLER (infinite feel)
  const onDragEnd = (_, info) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    if (offset < -100 || velocity < -500) {
      setIndex((prev) => (prev + 1) % total);
    } else if (offset > 100 || velocity > 500) {
      setIndex((prev) => (prev - 1 + total) % total);
    }
  };

  return (
    <section className="relative max-w-6xl mx-auto px-6 py-24 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-1/4 w-72 h-72 bg-purple-200 blur-3xl opacity-40 rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-blue-200 blur-3xl opacity-40 rounded-full" />
      </div>

      {/* HEADER */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Client Experience
        </h2>
        <p className="text-gray-500 mt-3">
          Premium results trusted by growing brands
        </p>
      </div>

      {/* FEATURED */}
      <div className="mb-10 text-center">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-6 py-5 rounded-2xl bg-white/70 backdrop-blur-xl border shadow-sm max-w-xl"
        >
          <div className="flex justify-center gap-1 text-yellow-400 mb-3">
            {Array.from({ length: testimonials[index].rating }).map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>

          <p className="text-gray-700 text-lg leading-relaxed">
            “{testimonials[index].text}”
          </p>

          <div className="mt-4">
            <h4 className="font-semibold">{testimonials[index].name}</h4>
            <p className="text-sm text-gray-500">
              {testimonials[index].role} • {testimonials[index].company}
            </p>
          </div>
        </motion.div>
      </div>

      {/* CAROUSEL */}
      <div
        ref={containerRef}
        className="relative overflow-hidden cursor-grab active:cursor-grabbing"
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: -CARD_WIDTH * total, right: 0 }}
          onDragEnd={onDragEnd}
          style={{ x }}
          className="flex gap-4"
        >
          {testimonials.map((t, i) => {
            const isActive = i === index;

            return (
              <motion.div
                key={i}
                onClick={() => setIndex(i)}
                className={`min-w-[320px] p-5 rounded-2xl border transition
                ${isActive
                    ? "bg-white shadow-lg border-purple-200 scale-105"
                    : "bg-white/60 opacity-60 scale-95"
                  }`}
                whileHover={{ scale: 1.03 }}
              >
                {/* stars */}
                <div className="flex gap-1 text-yellow-400 mb-3">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <span key={idx}>★</span>
                  ))}
                </div>

                <p className="text-sm text-gray-600 leading-relaxed">
                  “{t.text}”
                </p>

                <div className="mt-4">
                  <h4 className="font-semibold text-sm">{t.name}</h4>
                  <p className="text-xs text-gray-500">
                    {t.role} • {t.company}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* PROGRESS DOTS */}
      <div className="flex justify-center mt-8 gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-purple-500" : "w-2 bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}