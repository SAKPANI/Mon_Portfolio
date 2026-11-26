import React, { useState } from 'react'
import { Mail, Check, MessageSquare, Send, ArrowUpRight, Github, PhoneCall } from 'lucide-react'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import { trackEvent } from '../../lib/analytics'

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('paguiyedousakapani@gmail.com')
    setCopied(true)
    trackEvent('contact_intent', undefined, { type: 'copy_email' })
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMsg('')
    setSuccess(false)

    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.from('messages').insert({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject || 'Prise de contact Portfolio',
          message: form.message.trim(),
          status: 'unread',
          is_important: false,
        })
        if (error) throw error
      } else {
        const localMessages = JSON.parse(localStorage.getItem('dev_messages') || '[]')
        localMessages.unshift({
          id: crypto.randomUUID(),
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject || 'Prise de contact Portfolio',
          message: form.message.trim(),
          status: 'unread',
          is_important: false,
          created_at: new Date().toISOString(),
        })
        localStorage.setItem('dev_messages', JSON.stringify(localMessages))
      }

      setSuccess(true)
      setForm({ name: '', email: '', subject: '', message: '' })
      trackEvent('contact_intent', undefined, { type: 'form_submission' })
    } catch (err: unknown) {
      console.error(err)
      setErrorMsg("Erreur lors de l'envoi. Veuillez réessayer ou me contacter par email.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 relative max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Colonne informations & passerelles directes */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono-code">
            05. INITIALISATION D'ÉCHANGE
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight leading-tight">
            Prêt pour de nouveaux défis en Data Science.
          </h2>

          <p className="text-slate-400 text-sm leading-relaxed">
            Basé à Lomé, Togo. Ouvert aux propositions de stages, aux projets de recherche appliquée et aux partenariats technologiques.
          </p>

          <div className="space-y-3 pt-2">
            {/* Bouton Copier Email */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full text-left p-4 rounded-2xl bento-card flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-mono-code uppercase">Email Direct</div>
                  <div className="text-xs font-semibold text-white group-hover:text-cyan-300 font-mono-code">
                    paguiyedousakapani@gmail.com
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-mono-code text-cyan-400">
                {copied ? 'Copié ✓' : 'Copier'}
              </span>
            </button>

            {/* Lien WhatsApp direct */}
            <a
              href="https://wa.me/22891149827"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('contact_intent', undefined, { type: 'whatsapp_click' })}
              className="block p-4 rounded-2xl bento-card group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <img src="https://cdn.simpleicons.org/whatsapp/34D399" alt="" className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-mono-code uppercase">WhatsApp Direct</div>
                    <div className="text-xs font-semibold text-white group-hover:text-emerald-300 font-mono-code">
                      +228 91 14 98 27
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
              </div>
            </a>

            {/* Lien GitHub */}
            <a
              href="https://github.com/SAKPANI"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('github_click', undefined, { source: 'contact_section' })}
              className="block p-4 rounded-2xl bento-card group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-white">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-mono-code uppercase">GitHub Profile</div>
                    <div className="text-xs font-semibold text-white group-hover:text-cyan-300 font-mono-code">
                      github.com/SAKPANI
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </div>
            </a>
          </div>
        </div>

        {/* Terminal de transmission (Formulaire) */}
        <div className="lg:col-span-7">
          <div className="bento-card p-8 rounded-3xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-cyan-400" />
                <h3 className="text-base font-bold font-display text-white">
                  Transmission Sécurisée Directe
                </h3>
              </div>
              <span className="text-[10px] font-mono-code text-slate-500">
                ENDPOINT: POSTGRES_RLS
              </span>
            </div>

            {success ? (
              <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-lg text-white">Message Enregistré avec Succès</h4>
                <p className="text-xs font-mono-code text-slate-300 max-w-sm mx-auto">
                  Votre transmission a été stockée dans la base de données sécurisée. Je vous répondrai dans les meilleurs délais.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-4 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-mono-code font-bold"
                >
                  Envoyer un nouveau message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-mono-code">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono-code text-slate-300 mb-1">
                      Identité / Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ex: Koffi Mensah"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 text-xs font-mono-code transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono-code text-slate-300 mb-1">
                      Adresse Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="contact@organisation.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 text-xs font-mono-code transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono-code text-slate-300 mb-1">
                    Nature du projet / Sujet
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white text-xs font-mono-code focus:outline-none focus:border-cyan-400 transition-colors"
                  >
                    <option value="">— Sélectionner une catégorie —</option>
                    <option value="Stage Data Science">Stage en Data Science / IA</option>
                    <option value="Collaboration Machine Learning">Collaboration Machine Learning</option>
                    <option value="Projet Académique EPL">Projet étudiant / Hackathon</option>
                    <option value="Autre">Autre sollicitation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono-code text-slate-300 mb-1">
                    Votre message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Détaillez votre proposition ou besoin algorithmique..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-600 text-xs font-mono-code focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 disabled:opacity-50"
                >
                  {submitting ? (
                    <span className="font-mono-code">TRANSMISSION EN COURS...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Transmettre le Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
