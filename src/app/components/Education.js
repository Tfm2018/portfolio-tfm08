export default function Education() {
  const education = [
    {
      year: "2025 - Présent",
      degree: "Master en Sciences de l’Ingénieur Industriel",
      field: "Spécialisation Électromécanique (finalité : Automatique)",
      school: "Haute École Louvain en Hainaut (HELHa)",
    },
    {
      year: "2021 - 2024",
      degree: "Ingénieur de conception en génie électrique",
      field:
        "Électronique, Électrotechnique, Automatique et Informatique Industrielle",
      school: "École Supérieure Polytechnique de Dakar",
    },
    {
      year: "2018 - 2021",
      degree: "Licence en Génie électrique",
      field: "Électronique et Systèmes des télécommunications",
      school: "École Supérieure Polytechnique de Dakar",
    },
  ];

  return (
    <section
      id="education"
      className="relative min-h-screen pt-28 md:pt-32 bg-neutral-950 text-white overflow-hidden"
    >
      {/* Glow décoratif */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center md:text-left">
          Formation & Parcours
        </h2>

        <div className="border-l-2 border-white/20 pl-8 space-y-12">
          {education.map((edu, index) => (
            <div key={index} className="relative">
              <span className="absolute -left-5 top-1 w-3 h-3 bg-blue-500 rounded-full"></span>
              <p className="text-gray-400 text-sm">{edu.year}</p>
              <h3 className="text-xl font-semibold">{edu.degree}</h3>
              <p className="text-gray-300">{edu.field}</p>
              <p className="text-gray-500 text-sm">{edu.school}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
