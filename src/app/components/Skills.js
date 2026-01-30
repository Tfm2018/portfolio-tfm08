export default function Skills() {
  const skills = [
    {
      title: "Automatisation & Industrie",
      items: [
        "Automates programmables (PLC)",
        "Systèmes automatisés",
        "Électromécanique",
        "Capteurs & actionneurs",
      ],
    },
    {
      title: "Informatique & Programmation",
      items: [
        "C / C++",
        "JavaScript",
        "Python",
        "Algorithmique",
      ],
    },
    {
      title: "Systèmes & Réseaux",
      items: [
        "Linux (administration)",
        "Réseaux industriels",
        "IoT",
        "Systèmes embarqués",
      ],
    },
  ];

  return (
    <section id="skills" className="bg-neutral-950 text-white py-24">
      <div className="flex flex-col justify-center text-center md:text-left">
        
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Compétences
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur hover:bg-white/10 transition"
            >
              <h3 className="text-xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                {skill.title}
              </h3>

              <ul className="space-y-2 text-gray-300">
                {skill.items.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
