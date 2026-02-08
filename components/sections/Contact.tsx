'use client'

import { useState } from 'react'
import { Mail, Github, Linkedin, Send, Phone } from 'lucide-react'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')

    const formElement = e.currentTarget
    const formData = new FormData(formElement)
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
        formElement.reset()
        setTimeout(() => setStatus('idle'), 4000)
      } else {
        setStatus('error')
        console.error('Erreur Web3Forms:', data.message)
      }
    } catch (error) {
      setStatus('error')
      console.error('Erreur réseau:', error)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-center">Contact</h2>
        
        <p className="text-sm sm:text-base lg:text-lg text-neutral-300 mb-8 sm:mb-12 max-w-2xl mx-auto text-center px-4">
          Intéressé par une collaboration ou simplement envie d'échanger ? 
          N'hésitez pas à me contacter.
        </p>

        {/* Formulaire */}
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto mb-8 sm:mb-12 p-6 sm:p-8 bg-neutral-900/50 rounded-2xl border border-neutral-800"
        >
          <div className="space-y-4 sm:space-y-6">
            <div>
              <label htmlFor="name" className="block text-xs sm:text-sm font-medium mb-2">
                Nom
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base bg-neutral-800 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs sm:text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base bg-neutral-800 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                placeholder="votre.email@exemple.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs sm:text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base bg-neutral-800 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors resize-none"
                placeholder="Votre message..."
              />
            </div>

            {/* Champ anti-spam */}
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              <Send size={18} />
              {status === 'loading' ? 'Envoi en cours...' : 'Envoyer'}
            </button>

            {status === 'success' && (
              <div className="text-center text-emerald-400 font-semibold p-3 sm:p-4 bg-emerald-500/10 rounded-lg border border-emerald-500/30 text-xs sm:text-sm">
                Message envoyé avec succès ! Je vous répondrai rapidement.
              </div>
            )}

            {status === 'error' && (
              <div className="text-center text-red-400 font-semibold p-3 sm:p-4 bg-red-500/10 rounded-lg border border-red-500/30 text-xs sm:text-sm">
                Une erreur est survenue. Réessayez ou contactez-moi directement par email.
              </div>
            )}
          </div>
        </form>

        {/* Liens de contact alternatifs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <a
            href="mailto:romain_montagnon@yahoo.fr"
            className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors justify-center"
          >
            <Mail size={18} />
            <span className="text-xs sm:text-sm truncate">Email</span>
          </a>

          <a
            href="tel:+33686231118"
            className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors justify-center"
          >
            <Phone size={18} />
            <span className="text-xs sm:text-sm">06 86 23 11 18</span>
          </a>
          
          <a
            href="https://github.com/Romain-mont"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors justify-center"
          >
            <Github size={18} />
            <span className="text-xs sm:text-sm">GitHub</span>
          </a>
          
          <a
            href="https://www.linkedin.com/in/romain-montagnon-642307159/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors justify-center"
          >
            <Linkedin size={18} />
            <span className="text-xs sm:text-sm">LinkedIn</span>
          </a>
        </div>

        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-neutral-800 text-center">
          <p className="text-neutral-500 text-xs sm:text-sm">
            © 2026 Romain Montagnon. Tous droits réservés.
          </p>
        </div>
      </div>
    </section>
  )
}
