'use client'

import { Brain, TrendingUp } from 'lucide-react'

export default function HybridStory() {
  return (
    <section id="hybrid-story" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-center">Pourquoi l'IA ?</h2>
        <p className="text-sm sm:text-base text-neutral-400 text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
          Mon passage par le marketing n'est pas un détour, c'est un atout.
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Marketing Insights */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg blur-xl group-hover:blur-2xl transition-all"></div>
            <div className="relative border border-neutral-800 rounded-lg p-6 sm:p-8 bg-neutral-950/90 hover:border-neutral-700 transition-colors">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 sm:p-3 bg-blue-600/10 rounded-lg">
                  <TrendingUp className="text-blue-400" size={24} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">Marketing Insights</h3>
              </div>
              
              <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-neutral-300">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2 flex-shrink-0">→</span>
                  <span>Analyse comportementale des clients</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2 flex-shrink-0">→</span>
                  <span>Optimisation des campagnes marketing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2 flex-shrink-0">→</span>
                  <span>Segmentation et ciblage précis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2 flex-shrink-0">→</span>
                  <span>ROI et métriques de performance</span>
                </li>
              </ul>
            </div>
          </div>

          {/* AI Logic */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-teal-600/20 rounded-lg blur-xl group-hover:blur-2xl transition-all"></div>
            <div className="relative border border-neutral-800 rounded-lg p-6 sm:p-8 bg-neutral-950/90 hover:border-neutral-700 transition-colors">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 sm:p-3 bg-emerald-600/10 rounded-lg">
                  <Brain className="text-emerald-400" size={24} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">AI Logic</h3>
              </div>
              
              <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-neutral-300">
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-2 flex-shrink-0">→</span>
                  <span>Modèles de Machine Learning avancés</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-2 flex-shrink-0">→</span>
                  <span>Systèmes RAG et LLM personnalisés</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-2 flex-shrink-0">→</span>
                  <span>Automatisation intelligente</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-2 flex-shrink-0">→</span>
                  <span>Prédictions et recommandations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 text-center px-4">
          <p className="text-base sm:text-lg text-neutral-400 max-w-3xl mx-auto">
            En IA, comprendre le problème métier est aussi important que coder l'algorithme.
            Mon background marketing me permet de concevoir des solutions IA qui 
            <span className="text-blue-400 font-semibold"> résolvent de vrais besoins</span>, pas juste des défis techniques.
          </p>
        </div>
      </div>
    </section>
  )
}
