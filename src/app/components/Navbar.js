"use client";
import { useState } from "react";
import { Link } from "react-scroll";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Accueil", to: "hero" },
    { name: "Compétences", to: "skills" },
    { name: "Expériences", to: "experience" },
    { name: "Projets", to: "projects" },
    { name: "Formation", to: "education" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo / Nom */}
        <div className="text-white font-bold text-lg">
          Fallou Mbacké Thiam
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-6">
          {links.map((link, index) => (
            <Link
              key={index}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-80}
              className="text-gray-300 hover:text-blue-400 cursor-pointer transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-black/90 px-6 pb-6">
          {links.map((link, index) => (
            <Link
              key={index}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-80}
              className="block py-3 text-gray-300 hover:text-blue-400 cursor-pointer transition"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
