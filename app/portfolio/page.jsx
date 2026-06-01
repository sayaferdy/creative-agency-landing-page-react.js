import Link from "next/link";
import Image from "next/image";

import Navbar from "@/components/Navbar";
import { projects } from "@/data/portfolio";

export default function PortfolioPage() {
  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-24">
        {/* HEADER */}
        <div className="mb-16 md:mb-20">
          <p className="text-gray-500 mb-3">
            Portfolio
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
            Selected Work
          </h1>

          <p className="text-gray-600 mt-6 max-w-2xl text-sm md:text-base">
            Explore our complete collection of projects, crafted with strategy,
            creativity, and modern development.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.slug}`}
              className="group"
            >
              <div className="relative">
                {/* OUTER FRAME */}
                <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-gray-200 to-gray-300 blur-[1px] opacity-60 group-hover:opacity-80 transition" />

                {/* IMAGE */}
                <div className="relative h-[260px] sm:h-[340px] md:h-[420px] rounded-[2rem] overflow-hidden border border-gray-200 shadow-sm">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>

                {/* TEXT CARD */}
                <div className="relative -mt-6 md:-mt-8 mx-4 md:mx-6">
                  <div className="bg-white/80 backdrop-blur-md border border-white/40 rounded-[1.5rem] px-4 md:px-5 py-4 shadow-lg group-hover:translate-x-1 group-hover:-translate-y-1 transition duration-300">
                    <p className="text-xs tracking-widest text-gray-500 uppercase">
                      {project.category}
                    </p>

                    <h2 className="text-lg md:text-xl font-semibold mt-1">
                      {project.title}
                    </h2>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}