"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();


    console.log(form);

    alert("Message sent (demo only)");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="w-full py-24 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">

        {/* LEFT - CTA */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2 flex flex-col justify-center"
        >
          <h2 className="text-4xl font-bold mb-4">
            Let’s build something amazing
          </h2>

          <p className="text-gray-600 mb-8">
            Have a project in mind? Let’s talk and bring your idea to life with modern web design and development.
          </p>

          {/* WHATSAPP CTA */}
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            className="inline-flex items-center justify-center bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-3 rounded-xl transition w-fit"
          >
            Chat on WhatsApp
          </a>
        </motion.div>

        {/* RIGHT - FORM */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2 bg-white p-8 rounded-2xl shadow-lg"
        >
          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              rows="5"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
              required
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Send Message
            </button>

          </form>
        </motion.div>

      </div>
    </section>
  );
}