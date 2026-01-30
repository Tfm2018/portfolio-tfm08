"use client";

import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-screen pt-28 md:pt-32 bg-neutral-950 text-white flex flex-col justify-between overflow-hidden"
    >
      {/* Glow décoratif */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/30 rounded-full blur-3xl"></div>

      {/* Contenu principal */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        <div className="max-w-3xl text-center px-6">
          <h2 className="text-4xl font-bold mb-8">Contact</h2>

          <p className="text-gray-300 mb-12">
            N’hésitez pas à me contacter pour toute collaboration,
            opportunité professionnelle ou projet technique.
          </p>

          <div className="flex justify-center gap-10 text-2xl">
            <a
              href="mailto:elhadji@example.com"
              className="relative group transition"
            >
              <FaEnvelope className="transition-transform duration-300 group-hover:scale-125 group-hover:text-blue-400" />
            </a>

            <a
              href="https://www.linkedin.com/in/tonprofil"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group transition"
            >
              <FaLinkedin className="transition-transform duration-300 group-hover:scale-125 group-hover:text-blue-400" />
            </a>

            <a
              href="https://github.com/tonprofil"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group transition"
            >
              <FaGithub className="transition-transform duration-300 group-hover:scale-125 group-hover:text-blue-400" />
            </a>
          </div>
        </div>
      </div>

      {/* Signature / Footer */}
      <footer className="relative z-10 py-6 text-center text-sm text-gray-500 border-t border-white/10">
        © {new Date().getFullYear()} El Hadji Fallou Mbacké Thiam · Tous droits réservés
      </footer>
    </section>
  );
}
