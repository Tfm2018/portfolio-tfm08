export default function Experience() {
  const experiences = [
    {
      role: "Stagiaire en automatisation",
      company: "Port Autonome de Dakar",
      period: "2024",
      description:
        "Participation à des projets d’automatisation industrielle, câblage d’armoires électriques, lecture de schémas et mise en service de systèmes électromécaniques.",
    },
    {
      role: "Projet académique – Systèmes automatisés",
      company: "Université / Haute école",
      period: "2023",
      description:
        "Conception et simulation de systèmes automatisés (API, capteurs, actionneurs), programmation logique et analyse fonctionnelle.",
    },
    {
      role: "Formation pratique en électronique & IoT",
      company: "Sonatel Academy / Auto-formation",
      period: "2023",
      description:
        "Réalisation de projets en électronique, IoT et systèmes embarqués : ESP8266, capteurs, automatisation et supervision.",
    },
  ];

  return (
    <section
      id="experience"
      className="relative py-32 bg-neutral-950 text-white overflow-hidden"
    >
      {/* Glow décoratif */}
      <div className="absolute -top-40 right-0 w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Titre */}
        <div className="flex flex-col justify-center text-center md:text-left">
          <p className="uppercase tracking-widest text-sm text-gray-400 mb-3">
            Parcours professionnel
          </p>
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Expériences{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              professionnelles
            </span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-white/20 pl-10 space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              {/* Point */}
              <div className="absolute -left-[22px] top-1 w-4 h-4 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"></div>

              {/* Carte */}
              <div className="bg-neutral-900/60 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg hover:border-white/20 transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-semibold">{exp.role}</h3>
                  <span className="text-sm text-gray-400">
                    {exp.period}
                  </span>
                </div>

                <p className="text-blue-400 font-medium mb-3">
                  {exp.company}
                </p>

                <p className="text-gray-300 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
