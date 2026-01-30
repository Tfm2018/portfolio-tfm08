"use client";

import Lottie from "lottie-react";
import circuitAnimation from "../animations/circuit.json";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 md:pt-32 flex items-center bg-neutral-950 text-white overflow-hidden"
    >
      {/* Glow décoratif */}
      <div className="absolute -top-40 -left-40 w-[400px] h-[400px] md:w-[500px] md:h-[500px] bg-purple-600/30 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 -right-40 w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-blue-600/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Texte */}
        <div className="text-center md:text-left">
          <p className="uppercase tracking-widest text-sm text-gray-400 mb-4">
            Portfolio
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            El Hadji Fallou <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Mbacké Thiam
            </span>
          </h1>

          <p className="text-base md:text-lg text-gray-300 max-w-xl mx-auto md:mx-0 mb-8">
            Élève ingénieur industriel en électromécanique, spécialisé en
            automatique, à la Haute École de Louvain en Hainaut (HELHa).
            Passionné par l’automatisation industrielle, l’industrie 4.0,
            les systèmes embarqués et les technologies de l’énergie.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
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
        <div className="flex justify-center mt-12 md:mt-0">
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 md:rotate-6">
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
