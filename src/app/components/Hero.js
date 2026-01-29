"use client";

import Lottie from "lottie-react";
import circuitAnimation from "../animations/circuit.json";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-neutral-950 text-white overflow-hidden">
      
      {/* Glow décoratif */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 -right-40 w-[400px] h-[400px] bg-blue-600/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Texte */}
        <div>
          <p className="uppercase tracking-widest text-sm text-gray-400 mb-4">
            Portfolio
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            El Hadji Fallou <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Mbacké Thiam
            </span>
          </h1>

          <p className="text-lg text-gray-300 max-w-xl mb-8">
            
            Élève ingénieur industriel en électromécanique, spécialisé en automatique, 
            à la Haute École de Louvain en Hainaut (HELHa).Fort d’un solide parcours en génie électrique, 
            je m’intéresse particulièrement à l’automatisation industrielle, à l’industrie 4.0, aux systèmes industriels, 
            aux systèmes embarqués et aux technologies de l’énergie.
            
          </p>

          <div className="flex gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-white/30 rounded-lg hover:border-white transition"
            >
              Me contacter
            </a>
          </div>
        </div>

        {/* Animation circuit électronique */}
        <div className="hidden md:flex justify-center">
          <div className="relative w-72 h-72 rotate-6">
            <Lottie
              animationData={circuitAnimation}
              loop
              className="w-full h-full"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
