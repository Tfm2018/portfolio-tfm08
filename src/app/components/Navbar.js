"use client";
import { Link } from "react-scroll";

export default function Navbar() {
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
        <div className="text-white font-bold text-xl">
          Fallou Mbacké Thiam
        </div>

        <div className="flex gap-6">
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
      </div>
    </nav>
  );
}
