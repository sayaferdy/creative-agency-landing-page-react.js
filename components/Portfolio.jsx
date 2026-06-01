"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { projects } from "@/data/portfolio";

export default function Portfolio() {
  return (
    <section id="portfolio" className="max-w-6xl mx-auto px-6 py-32">
      {/* HEADER */}
      <div className="mb-16">
        <h2 className="text-5xl font-bold">Selected Work</h2>
        <p className="text-gray-600 mt-4 max-w-xl">
          Real projects crafted with design, motion, and strategy.
        </p>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6 auto-rows-[300px]">
        {projects.slice(0, 4).map((p) => (
          <Link key={p.id} href={`/portfolio/${p.slug}`}>
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer h-full ${
                p.size === "large" ? "md:col-span-2" : ""
              }`}
            >
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                <div className="bg-white/10 border border-white/20 backdrop-blur-md p-4 rounded-xl text-white w-full">
                  <p className="text-sm opacity-80">{p.category}</p>
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* VIEW MORE */}
      <div className="flex justify-center mt-14">
        <Link
          href="/portfolio"
          className="px-6 py-3 rounded-full border border-gray-200 hover:bg-black hover:text-white transition"
        >
          View More →
        </Link>
      </div>
    </section>
  );
}