'use client'

import { Globe, Plane, Languages, Calendar, Trophy, Dumbbell } from 'lucide-react'

const timeline = [
  { year: '2025-2026', title: 'Web design / Développeur IA', location: 'WEROCKET (Alternance)', type: 'work' },
  { year: '2024-2025', title: 'Concepteur Développeur d\'Applications', location: 'O\'Clock', type: 'work' },
  { year: '2023-2024', title: 'Client Advisor', location: 'Louis Vuitton NZ', type: 'work' },
  { year: '2019-2021', title: 'Marketing Analyst', location: 'Danone Paris', type: 'work' },
]

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-6 text-center">Au-delà du code</h2>
        <p className="text-sm sm:text-base text-neutral-400 text-center mb-12 sm:mb-16 max-w-2xl mx-auto px-4">
          Un parcours hybride, des passions qui nourrissent ma vision du développement
        </p>

        {/* Histoire concise */}
        <div className="mb-12 sm:mb-16 p-6 sm:p-8 bg-gradient-to-br from-neutral-900/80 to-neutral-800/50 rounded-2xl border border-neutral-700">
          <p className="text-sm sm:text-base lg:text-lg text-neutral-300 leading-relaxed">
            Après <span className="text-blue-400 font-semibold">Danone</span> et
            <span className="text-blue-400 font-semibold"> Louis Vuitton en Nouvelle-Zélande</span>, 
            j'ai fait le choix de la reconversion. Aujourd'hui en alternance chez 
            <span className="text-purple-400 font-semibold"> WEROCKET</span>, je développe des systèmes IA 
            en combinant ma compréhension des enjeux business et mes compétences techniques. 
            Mon parcours atypique n'est pas un détour, <span className="text-emerald-400 font-semibold">c'est ma force</span>.
          </p>
        </div>

        {/* Timeline rapide */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
            <Calendar className="text-purple-400" size={20} />
            <h3 className="text-xl sm:text-2xl font-bold">Parcours</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {timeline.map((item, index) => (
              <div
                key={index}
                className="px-4 sm:px-6 py-3 sm:py-4 bg-neutral-900/50 rounded-xl border border-neutral-700 hover:border-purple-500 transition-colors"
              >
                <p className="text-xs text-purple-400 font-mono mb-1">{item.year}</p>
                <p className="font-bold text-xs sm:text-sm">{item.title}</p>
                <p className="text-xs text-neutral-400">{item.location}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Passions & Intérêts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Voyages */}
          <div className="p-5 sm:p-6 bg-neutral-900/50 rounded-xl border border-neutral-800 hover:border-emerald-500 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/10 rounded-lg">
                <Plane className="text-emerald-400" size={20} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold">Voyages</h3>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-neutral-400">
              <li className="flex items-center gap-2">
                <span>🇳🇿</span> Nouvelle-Zélande (1 an)
              </li>
              <li className="flex items-center gap-2">
                <span>🇯🇵</span> Japon
              </li>
              <li className="flex items-center gap-2">
                <span>🇬🇧</span> Angleterre (9 mois)
              </li>
            </ul>
          </div>

          {/* Échecs */}
          <div className="p-5 sm:p-6 bg-neutral-900/50 rounded-xl border border-neutral-800 hover:border-blue-500 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Trophy className="text-blue-400" size={20} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold">Échecs</h3>
            </div>
            <p className="text-neutral-400 text-xs sm:text-sm">
              Stratégie, anticipation, prise de décision sous pression. 
              Les échecs affinent ma manière de résoudre des problèmes complexes.
            </p>
          </div>

          {/* Sport */}
          <div className="p-5 sm:p-6 bg-neutral-900/50 rounded-xl border border-neutral-800 hover:border-purple-500 transition-colors sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Dumbbell className="text-purple-400" size={20} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold">Sport</h3>
            </div>
            <p className="text-neutral-400 text-xs sm:text-sm">
              Tennis, football, fitness. La discipline sportive nourrit ma persévérance 
              et ma capacité à travailler en équipe.
            </p>
          </div>
        </div>

        {/* Langues */}
        <div className="p-5 sm:p-6 bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-2xl border border-blue-500/30">
          <div className="flex items-center gap-3 mb-4 sm:mb-6 justify-center">
            <Languages className="text-blue-400" size={20} />
            <h3 className="text-lg sm:text-xl font-bold">Langues</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <div className="text-center">
              <span className="text-2xl sm:text-3xl mb-2 block">🇫🇷</span>
              <p className="font-semibold text-sm sm:text-base">Français</p>
              <p className="text-xs text-neutral-400">Natif</p>
            </div>
            <div className="text-center">
              <span className="text-2xl sm:text-3xl mb-2 block">🇬🇧</span>
              <p className="font-semibold text-sm sm:text-base">Anglais</p>
              <p className="text-xs text-neutral-400">Courant</p>
            </div>
            <div className="text-center">
              <span className="text-2xl sm:text-3xl mb-2 block">🇪🇸</span>
              <p className="font-semibold text-sm sm:text-base">Espagnol</p>
              <p className="text-xs text-neutral-400">Intermédiaire</p>
            </div>
          </div>
        </div>

        {/* Valeurs finales */}
        <div className="mt-8 sm:mt-12 text-center px-4">
          <p className="text-sm sm:text-base text-neutral-400 italic">
            "Les meilleures solutions techniques naissent d'une compréhension profonde des besoins humains."
          </p>
        </div>
      </div>
    </section>
  )
}
