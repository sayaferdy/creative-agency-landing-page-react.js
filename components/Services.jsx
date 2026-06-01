"use client";

import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Web Design",
    description:
      "Beautiful interfaces crafted to increase engagement, trust, and conversion.",
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Fast, scalable websites built with modern technologies and exceptional performance.",
  },
  {
    number: "03",
    title: "Brand Identity",
    description:
      "Distinct visual systems that help brands stand out and stay memorable.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-32">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-200 opacity-30 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-200 opacity-20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-20 h-1 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 mb-8" />

          <p className="uppercase tracking-[0.25em] text-sm text-gray-500">
            Services
          </p>

          <div className="grid lg:grid-cols-2 gap-12 mt-6">
            <h2 className="text-5xl md:text-7xl font-black tracking-[-0.05em] leading-[0.95]">
              Build products{" "}
              <span className="text-purple-500">people remember.</span>
            </h2>

            <p className="text-lg text-gray-600 max-w-xl lg:ml-auto">
              We help ambitious startups and brands design, build, and launch
              digital experiences that feel modern, perform fast, and create
              lasting impact.
            </p>
          </div>
        </motion.div>

        {/* SERVICES */}
        <div className="mt-24">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ x: 8 }}
              className="group relative border-b border-gray-200 py-10 cursor-pointer overflow-hidden"
            >
              <div className="grid md:grid-cols-[120px_1fr_auto] gap-6 items-center relative z-10">
                <span className="text-5xl md:text-6xl font-bold text-gray-200 group-hover:text-purple-400 transition">
                  {service.number}
                </span>

                <div>
                  <h3 className="text-3xl md:text-4xl font-bold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-gray-500 max-w-xl">
                    {service.description}
                  </p>
                </div>

                <div className="text-3xl text-gray-300 group-hover:text-purple-500 group-hover:translate-x-2 transition-all">
                  →
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition duration-500" />
            </motion.div>
          ))}
        </div>

        {/* STATS */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-28"
        >
          <div className="text-center">
            <p className="uppercase tracking-[0.25em] text-sm text-gray-500">
              Trusted By Growing Brands
            </p>

            <h3 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Building digital experiences that deliver results.
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mt-10">
            {[
              { number: "5+", label: "Years Experience" },
              { number: "50+", label: "Projects Delivered" },
              { number: "98%", label: "Client Satisfaction" },
              { number: "20+", label: "Happy Clients" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="group relative overflow-hidden rounded-2xl md:rounded-3xl border border-gray-200 bg-white p-5 sm:p-6 md:p-8"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-purple-50 to-cyan-50" />

                <div className="relative">
                  <h4 className="text-[clamp(2rem,8vw,4rem)] font-black tracking-[-0.05em] group-hover:text-purple-500 transition">
                    {item.number}
                  </h4>

                  <p className="mt-2 text-sm text-gray-500">
                    {item.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}