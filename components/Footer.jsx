"use client";

import { FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t bg-white">

      {/* MAIN FOOTER */}
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* ABOUT */}
        <div>
          <h2 className="text-xl font-bold mb-3">CreativeFlow</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            We are a creative agency focused on building modern, fast, and
            visually stunning web experiences for brands and startups.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>

          <ul className="space-y-2 text-gray-600 text-sm">
            {["Home", "Services", "Portfolio", "Testimonials", "Contact"].map(
              (item) => (
                <li
                  key={item}
                  className="hover:text-black cursor-pointer transition"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>

          <div className="space-y-3 text-sm text-gray-600">

            <div className="flex items-center gap-2">
              <span className="font-semibold">Email:</span>
              <span>hello@creativeflow.com</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-semibold">Address:</span>
              <span>Bandung, Indonesia</span>
            </div>

          </div>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="font-semibold mb-3">Follow Us</h3>

          <div className="flex gap-4">

            <a
              href="#"
              className="p-2 rounded-full border hover:bg-black hover:text-white transition duration-300"
            >
              <FaInstagram size={18} />
            </a>

            <a
              href="#"
              className="p-2 rounded-full border hover:bg-black hover:text-white transition duration-300"
            >
              <FaTwitter size={18} />
            </a>

            <a
              href="#"
              className="p-2 rounded-full border hover:bg-black hover:text-white transition duration-300"
            >
              <FaLinkedin size={18} />
            </a>

          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-3">

          <p>© 2026 CreativeFlow. All rights reserved.</p>

          <div className="flex gap-4">
            <span className="hover:text-black cursor-pointer transition">
              Privacy Policy
            </span>
            <span className="hover:text-black cursor-pointer transition">
              Terms of Service
            </span>
          </div>

        </div>
      </div>

    </footer>
  );
}