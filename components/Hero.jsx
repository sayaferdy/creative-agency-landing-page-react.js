"use client";

import { motion } from "framer-motion";

function AnimatedText({ text }) {
  const letters = text.split("");

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const child = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate="show"
      className="inline-block"
    >
      {letters.map((letter, i) => (
        <motion.span key={i} variants={child} className="inline-block">
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.span>
  );
}

/* HERO */
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-24">

      <div className="absolute inset-0 -z-10 overflow-hidden">

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 40, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`
            absolute
            top-[-250px]
            left-1/2
            -translate-x-1/2
            w-[600px]
            h-[600px]
            bg-purple-300
            opacity-30
            rounded-full
            blur-[150px]
          `}
        />

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`
            absolute
            bottom-[-150px]
            right-[-100px]
            w-[350px]
            h-[350px]
            bg-cyan-300
            opacity-20
            rounded-full
            blur-[120px]
          `}
        />
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 text-center relative">

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className={`
            hidden lg:block
            absolute
            left-0
            top-32
            bg-white
            border
            rounded-full
            px-4
            py-2
            text-sm
            shadow-lg
          `}
        >
          +40 Projects
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className={`
            hidden lg:block
            absolute
            right-0
            top-40
            bg-white
            border
            rounded-full
            px-4
            py-2
            text-sm
            shadow-lg
          `}
        >
          Motion Design
        </motion.div>

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="uppercase tracking-[0.25em] text-sm text-gray-500"
        >
          Creative Digital Studio
        </motion.p>

        {/* HERO TEXT */}
        <div className="mt-8">
          <h1 className="font-bold tracking-tight leading-[0.92] text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[4rem]">
            <AnimatedText text="CRAFTING" />
          </h1>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="font-bold tracking-tight leading-[0.92] text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[4rem]"
          >
            DIGITAL <span className="text-purple-500">MOMENTS.</span>
          </motion.h1>
        </div>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-8 max-w-2xl mx-auto text-gray-600 text-base md:text-lg leading-relaxed"
        >
          We craft premium digital experiences through design,
          motion, and storytelling that connect brands with people.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
        >
          <a
            href="#portfolio"
            className="bg-black text-white px-7 py-4 rounded-full hover:scale-105 transition inline-block text-center">
              Explore Work
          </a>

        <a
          href="https://wa.me/6281234567890?text=Halo%20saya%20ingin%20mulai%20project%20dengan%20Anda"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-gray-300 px-7 py-4 rounded-full hover:bg-gray-100 transition inline-block text-center">
            Start Project
        </a>
        </motion.div>

        {/* TRUST LINE */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-10 text-xs md:text-sm uppercase tracking-[0.25em] text-gray-400"
        >
          Design • Motion • Development • Branding
        </motion.p>

      </div>
    </section>
  );
}