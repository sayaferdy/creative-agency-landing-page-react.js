"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function PortfolioSlider({ images, title }) {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  // AUTO SLIDE
  useEffect(() => {
    if (!images || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [images]);

  return (
    <div>
      {/* MAIN IMAGE */}
      <div className="relative h-[250px] sm:h-[350px] md:h-[700px] overflow-hidden rounded-3xl">

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Image
              src={images[current]}
              alt={title}
              fill
              priority={current === 0}
              sizes="(max-width: 768px) 100vw, 80vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* PREV BUTTON */}
        <button
          onClick={prevSlide}
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-md shadow-xl border border-white/50 hover:scale-110 transition flex items-center justify-center"
        >
          <span className="text-base md:text-xl">←</span>
        </button>

        {/* NEXT BUTTON */}
        <button
          onClick={nextSlide}
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-md shadow-xl border border-white/50 hover:scale-110 transition flex items-center justify-center"
        >
          <span className="text-base md:text-xl">→</span>
        </button>

        {/* DOT INDICATOR */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2 rounded-full transition-all ${
                current === index
                  ? "w-8 bg-white"
                  : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* THUMBNAILS */}
      <div className="flex gap-3 mt-5 overflow-x-auto pb-2">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition ${
              current === index
                ? "border-black"
                : "border-transparent"
            }`}
          >
            <Image
              src={img}
              alt={`${title}-${index}`}
              fill
              sizes="120px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}