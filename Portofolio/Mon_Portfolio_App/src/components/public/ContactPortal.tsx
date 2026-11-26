import React, { useState } from 'react'
import {
  Mail,
  Check,
  MessageSquare,
  Send,
  ArrowUpRight,
  Github,
  Compass,
  Radio,
} from 'lucide-react'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import { trackEvent } from '../../lib/analytics'

export const ContactPortal: React.FC = () => {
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
    <section id="contact" className="py-28 relative w-full px-6 lg:px-14">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête de section */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-400/30 text-cyan-300 text-xs font-mono-code mb-4">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>SECTION // 05 — CANAL DE TRANSMISSION DIRECT</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight">
              Initialiser un Échange<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
                & Collaborer
              </span>
            </h2>

            <p className="text-slate-400 text-sm font-mono-code max-w-md">
              Disponible pour opportunités de stage, hackathons d'envergure et collaborations en Data Science et Machine Learning.
            </p>
          </div>
        </div>

        {/* Grille Formulaire + Cartes Réseaux */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Colonne Gauche : Coordonnées Directes */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Bouton Copier Email Direct */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full text-left p-5 rounded-3xl hud-frame flex items-center justify-between group"
            >
              <div className="hud-corner-tl" />
              <div className="hud-corner-br" />

              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-cyan-950/80 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-mono-code uppercase">Email Direct</div>
                  <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-cyan-300 font-mono-code">
                    paguiyedousakapani@gmail.com
                  </div>
                </div>
              </div>
              <span className="text-xs font-mono-code text-cyan-400 font-bold shrink-0">
                {copied ? 'Copié ✓' : 'Copier'}
              </span>
            </button>

            {/* Lien WhatsApp Direct */}
            <a
              href="https://wa.me/22891149827"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('contact_intent', undefined, { type: 'whatsapp_click' })}
              className="block p-5 rounded-3xl hud-frame group"
            >
              <div className="hud-corner-tl" />
              <div className="hud-corner-br" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-950/80 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <img src="https://cdn.simpleicons.org/whatsapp/34D399" alt="" className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-mono-code uppercase">WhatsApp Direct</div>
                    <div className="text-sm font-semibold text-white group-hover:text-emerald-300 font-mono-code">
                      +228 91 14 98 27
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
              </div>
            </a>

            {/* Lien GitHub Profil */}
            <a
              href="https://github.com/SAKPANI"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('github_click', undefined, { source: 'contact_section' })}
              className="block p-5 rounded-3xl hud-frame group"
            >
              <div className="hud-corner-tl" />
              <div className="hud-corner-br" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-white shrink-0">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-mono-code uppercase">Dépôt GitHub</div>
                    <div className="text-sm font-semibold text-white group-hover:text-cyan-300 font-mono-code">
                      github.com/SAKPANI
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </div>
            </a>

          </div>

          {/* Colonne Droite : Formulaire Cockpit */}
          <div className="lg:col-span-7">
            <div className="hud-frame p-8 sm:p-10 rounded-3xl">
              <div className="hud-corner-tl" />
              <div className="hud-corner-br" />

              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-base font-bold font-display text-white uppercase">
                    Formulaire de Transmission Sécurisée
                  </h3>
                </div>
                <span className="text-[10px] font-mono-code text-slate-500">
                  DB: SUPABASE // RLS_ACTIVE
                </span>
              </div>

              {success ? (
                <div className="p-8 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-center space-y-3 font-mono-code">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-white">Transmission Réussie</h4>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto">
                    Votre message a été enregistré dans la base de données PostgreSQL. Je vous répondrai dans les plus brefs délais.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-4 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold font-mono-code"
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
                        Nom complet ou Organisation *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Ex: Koffi Mensah"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 text-xs font-mono-code transition-colors"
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
                        placeholder="votre.email@entreprise.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 text-xs font-mono-code transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono-code text-slate-300 mb-1">
                      Objet de la sollicitation
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white text-xs font-mono-code focus:outline-none focus:border-cyan-400 transition-colors"
                    >
                      <option value="">— Sélectionner une catégorie —</option>
                      <option value="Offre de stage Data Science / IA">Offre de stage Data Science / IA</option>
                      <option value="Collaboration Machine Learning">Collaboration Machine Learning</option>
                      <option value="Projet Académique ou Hackathon">Projet étudiant / Hackathon</option>
                      <option value="Autre demande">Autre opportunité</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono-code text-slate-300 mb-1">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Détaillez votre proposition ou contexte technique..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-600 text-xs font-mono-code focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-display font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/25 disabled:opacity-50"
                  >
                    {submitting ? (
                      <span className="font-mono-code">TRANSMISSION DU SIGNAL EN COURS...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Transmettre la Demande</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
