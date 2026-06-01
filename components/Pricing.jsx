"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Landing Page",
    desc: "Perfect for promoting a product or service with a strong first impression.",
    price: "Rp1.000.000",
    features: [
      "1 Page Website",
      "Premium UI Design",
      "Fully Responsive",
      "SEO Friendly",
      "Free Hosting & Domain (1 Year)",
      "Optimized Performance",
      "1 Revision Included",
    ],
  },
  {
    name: "Business Website",
    desc: "Ideal for company profiles and growing businesses.",
    price: "Rp3.500.000",
    features: [
      "5–7 Pages",
      "Custom Premium Design",
      "CMS Integration",
      "Advanced SEO Setup",
      "Free Hosting & Domain (1 Year)",
      "Performance Optimization",
      "3 Revisions Included",
    ],
    highlight: true,
    popular: true,
  },
  {
    name: "Branding Package",
    desc: "Complete solution for website + brand identity.",
    price: "Rp7.000.000",
    features: [
      "Full Custom Website",
      "Logo & Brand Identity",
      "UI/UX Strategy",
      "Design System",
      "SEO Optimization",
      "High Performance Setup",
    ],
  },
];

export default function Pricing() {
  const handleWhatsApp = (planName, price) => {
    const message = `Hi, I want to order the ${planName} package (${price}). Can you help me get started?`;
    const url = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-gradient-to-b from-white to-gray-50 text-gray-900">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto px-4"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
          Pricing Plans
        </h2>
        <p className="mt-4 text-gray-500">
          Choose a plan that fits your business and start building your online presence.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="mt-14 grid gap-6 md:grid-cols-3 max-w-6xl mx-auto px-4">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className={`relative rounded-2xl border p-6 md:p-8 backdrop-blur-xl shadow-sm transition
              ${
                plan.highlight
                  ? "border-blue-500 bg-white shadow-lg"
                  : "border-gray-200 bg-white"
              }
            `}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full shadow">
                Most Popular
              </div>
            )}

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-semibold">
              {plan.name}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {plan.desc}
            </p>

            {/* Price */}
            <div className="mt-6 text-2xl md:text-3xl font-bold">
              {plan.price}
            </div>

            {/* Features */}
            <ul className="mt-6 space-y-3 text-sm text-gray-600">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            {/* Button */}
            <button
              onClick={() => handleWhatsApp(plan.name, plan.price)}
              className={`mt-8 w-full py-3 rounded-xl font-medium transition
                ${
                  plan.highlight
                    ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md"
                    : "bg-gray-900 text-white hover:bg-black"
                }
              `}
            >
              Get Started
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}