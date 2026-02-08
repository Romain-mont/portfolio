'use client'

import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
      <div className="max-w-4xl mx-auto text-center w-full">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-neutral-50 to-neutral-400 bg-clip-text text-transparent leading-tight">
            Romain Montagnon
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-neutral-400 font-mono px-4">
            Développeur Full-Stack spécialisé IA
          </p>
        </div>

        <p className="text-base sm:text-lg text-neutral-300 mb-8 sm:mb-12 max-w-2xl mx-auto text-balance px-4">
          L'analyse marketing au service de solutions IA concrètes
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-4 mb-12 sm:mb-16 px-4">
          <a
            href="#projects"
            className="px-6 sm:px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold transition-all hover:scale-105 text-center text-sm sm:text-base"
          >
            Voir mes projets
          </a>
          <a
            href="/romain-montagnon.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 sm:px-8 py-3 bg-neutral-800 hover:bg-neutral-700 rounded-lg font-semibold transition-all border border-neutral-700 hover:border-neutral-600 text-center text-sm sm:text-base"
          >
            Télécharger mon CV
          </a>
        </div>

        <div className="flex justify-center items-center gap-6 sm:gap-8">
          <a
            href="https://github.com/Romain-mont"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-neutral-50 transition-colors"
            aria-label="GitHub"
          >
            <Github size={20} className="sm:w-6 sm:h-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/romain-montagnon-642307159/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-neutral-50 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} className="sm:w-6 sm:h-6" />
          </a>
          <a
            href="mailto:romain_montagnon@yahoo.fr"
            className="text-neutral-400 hover:text-neutral-50 transition-colors"
            aria-label="Email"
          >
            <Mail size={20} className="sm:w-6 sm:h-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
