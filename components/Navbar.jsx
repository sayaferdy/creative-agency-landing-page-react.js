"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setOpen(false);
  };

  if (!mounted) {
    return (
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl rounded-full border border-white/20 bg-white/70 backdrop-blur-xl shadow-lg">
        <div className="px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            CreativeFlow
          </h1>
        </div>
      </nav>
    );
  }

  return (
    <>
      {/* NAVBAR DESKTOP */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl rounded-full border border-white/20 bg-white/70 backdrop-blur-xl shadow-lg">
        <div className="px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            CreativeFlow
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-gray-700">
            <li onClick={() => scrollToSection("home")} className="cursor-pointer hover:text-black">
              Home
            </li>
            <li onClick={() => scrollToSection("services")} className="cursor-pointer hover:text-black">
              Services
            </li>
            <li onClick={() => scrollToSection("portfolio")} className="cursor-pointer hover:text-black">
              Portfolio
            </li>
            <li onClick={() => scrollToSection("pricing")} className="cursor-pointer hover:text-black">
              Pricing
            </li>
            <li onClick={() => scrollToSection("contact")} className="cursor-pointer hover:text-black">
              Contact
            </li>
          </ul>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1 w-8 h-8 justify-center items-center z-50"
            onClick={() => setOpen(true)}
          >
            <span className="h-1 w-8 bg-gray-800" />
            <span className="h-1 w-8 bg-gray-800" />
            <span className="h-1 w-8 bg-gray-800" />
          </button>
        </div>
      </nav>

      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[999] bg-white/95 backdrop-blur-lg flex flex-col items-center justify-center gap-8 text-2xl text-gray-800 md:hidden"
          >
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 text-3xl"
            >
              ✕
            </button>

            <p onClick={() => scrollToSection("home")} className="cursor-pointer">
              Home
            </p>
            <p onClick={() => scrollToSection("services")} className="cursor-pointer">
              Services
            </p>
            <p onClick={() => scrollToSection("portfolio")} className="cursor-pointer">
              Portfolio
            </p>
            <p onClick={() => scrollToSection("pricing")} className="cursor-pointer">
              Pricing
            </p>
            <p onClick={() => scrollToSection("contact")} className="cursor-pointer">
              Contact
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}