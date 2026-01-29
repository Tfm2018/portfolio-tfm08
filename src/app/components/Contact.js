"use client";

import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-screen bg-neutral-950 text-white py-24 flex items-center justify-center overflow-hidden"
    >
      {/* Glow décoratif */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-3xl text-center px-6">
        <h2 className="text-4xl font-bold mb-8">Contact</h2>
        <p className="text-gray-300 mb-12">
          N’hésitez pas à me contacter pour toute collaboration ou opportunité.
        </p>

        <div className="flex justify-center gap-8 text-2xl">
          <a
            href="mailto:elhadji@example.com"
            className="relative group text-white transition"
          >
            <FaEnvelope className="transition-transform duration-300 group-hover:scale-125 group-hover:text-blue-400" />
            <span className="absolute inset-0 rounded-full bg-blue-400/20 opacity-0 group-hover:opacity-50 transition"></span>
          </a>

          <a
            href="https://www.linkedin.com/in/tonprofil"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group text-white transition"
          >
            <FaLinkedin className="transition-transform duration-300 group-hover:scale-125 group-hover:text-blue-400" />
            <span className="absolute inset-0 rounded-full bg-blue-400/20 opacity-0 group-hover:opacity-50 transition"></span>
          </a>

          <a
            href="https://github.com/tonprofil"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group text-white transition"
          >
            <FaGithub className="transition-transform duration-300 group-hover:scale-125 group-hover:text-blue-400" />
            <span className="absolute inset-0 rounded-full bg-blue-400/20 opacity-0 group-hover:opacity-50 transition"></span>
          </a>
        </div>
      </div>
    </section>
  );
}
