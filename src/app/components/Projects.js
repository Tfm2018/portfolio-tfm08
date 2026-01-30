export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen pt-28 md:pt-32 flex items-center bg-neutral-950 text-white overflow-hidden"
    >
      {/* Glow décoratif similaire au Hero */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 -right-40 w-[400px] h-[400px] bg-blue-600/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16">

        {/* Colonne gauche */}
        <div className="flex flex-col justify-center text-center md:text-left">
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">
            Réalisations
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Projets<br />sélectionnés
          </h2>

          <p className="text-gray-300 max-w-md mx-auto md:mx-0 leading-relaxed">
            Des projets concrets orientés automatisation, systèmes embarqués
            et développement logiciel, avec une approche ingénieur
            et orientée solution.
          </p>
        </div>

        {/* Colonne droite */}
        <div className="space-y-12">

          <div className="border-b border-white/10 pb-8">
            <h3 className="text-xl font-semibold mb-2">
              Système de gestion de présences
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              Application en C permettant la gestion des étudiants, des classes
              et des présences via des fichiers structurés.
            </p>
            <span className="text-xs text-gray-500">
              C • Algorithmique • Fichiers
            </span>
          </div>

          <div className="border-b border-white/10 pb-8">
            <h3 className="text-xl font-semibold mb-2">
              Système automatisé industriel
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              Conception d’un système automatisé intégrant capteurs,
              actionneurs et logique de commande.
            </p>
            <span className="text-xs text-gray-500">
              Automatisation • Capteurs • Électromécanique
            </span>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">
              Projet IoT – Surveillance intelligente
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              Collecte et analyse de données via microcontrôleur,
              communication réseau et supervision.
            </p>
            <span className="text-xs text-gray-500">
              IoT • Systèmes embarqués • Réseaux
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
