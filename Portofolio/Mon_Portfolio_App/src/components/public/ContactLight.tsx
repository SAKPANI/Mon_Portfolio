import React, { useState } from 'react'
import {
  Mail,
  Send,
  MessageSquare,
  CheckCircle2,
  Copy,
  ExternalLink,
  Phone,
  MapPin,
  Sparkles,
  AlertCircle,
} from 'lucide-react'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import { trackEvent } from '../../lib/analytics'

export const ContactLight: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return

    setStatus('sending')
    trackEvent('contact_intent', undefined, { email: form.email, subject: form.subject })

    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.from('messages').insert({
          name: form.name,
          email: form.email,
          subject: form.subject || 'Contact via Portfolio',
          message: form.message,
          status: 'unread',
        } as any)

        if (error) throw error
      } else {
        // En mode démo local
        await new Promise((resolve) => setTimeout(resolve, 800))
      }

      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error("Erreur lors de l'envoi du message:", err)
      setStatus('error')
    }
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('sakpani.paguiyedou@gmail.com')
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2500)
  }

  return (
    <section id="contact" className="py-28 relative w-full px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête de Section */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-code mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
            <span>05. CONNEXION & OPPORTUNITÉS</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-6xl font-black font-display text-slate-900 tracking-tight leading-tight">
              Construisons ensemble<br />
              <span className="text-blue-600">
                la prochaine solution IA.
              </span>
            </h2>

            <p className="text-slate-600 text-base max-w-md font-normal leading-relaxed">
              Disponible pour des projets de recherche appliquée, stages en Data Science ou collaborations Machine Learning d'envergure.
            </p>
          </div>
        </div>

        {/* Grille Contact Asymétrique & Moderne */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Colonne Gauche : Coordonnées Directes & Badge (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="glass-light-card p-8 rounded-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono-code">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>DISPONIBLE POUR PROJETS & STAGES</span>
              </div>

              <h3 className="font-display font-bold text-2xl text-slate-900">
                Une idée, une collaboration ou un échange technique ?
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                N'hésitez pas à m'écrire directement via le formulaire, par messagerie instantanée ou sur mes plateformes académiques et professionnelles.
              </p>

              <div className="pt-4 border-t border-slate-200/60 space-y-4">
                {/* Email Direct avec Copie */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono-code text-slate-400 uppercase">Email Personnel</div>
                      <div className="text-xs sm:text-sm font-semibold text-slate-900">sakpani.paguiyedou@gmail.com</div>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Copier l'adresse email"
                  >
                    {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* WhatsApp Direct */}
                <a
                  href="https://wa.me/22891149827"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-emerald-300 hover:bg-emerald-50/20 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono-code text-slate-400 uppercase">WhatsApp / Téléphone</div>
                      <div className="text-xs sm:text-sm font-semibold text-slate-900">+228 91 14 98 27</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors mr-2" />
                </a>

                {/* Localisation */}
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono-code text-slate-400 uppercase">Localisation</div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-900">Lomé, Togo · École Polytechnique</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Note d'intégrité */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-50/70 to-indigo-50/70 border border-blue-200/50 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-blue-600 shrink-0" />
              <p className="text-xs text-slate-600 leading-relaxed">
                Tous les messages envoyés sont automatiquement acheminés vers mon tableau de bord administrateur sécurisé.
              </p>
            </div>
          </div>

          {/* Colonne Droite : Formulaire Haute Définition (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-light-card p-8 sm:p-10 rounded-3xl h-full flex flex-col justify-between">
              
              <div className="mb-6">
                <h3 className="font-display font-black text-2xl text-slate-900">
                  Envoyer un message direct
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Remplissez ce formulaire et je vous répondrai dans les plus brefs délais.
                </p>
              </div>

              {status === 'success' ? (
                <div className="my-auto py-12 flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-slate-900">
                    Message transmis avec succès !
                  </h4>
                  <p className="text-slate-600 text-sm max-w-sm">
                    Merci pour votre prise de contact. Votre message est bien enregistré et une notification m'a été envoyée.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 px-6 py-2.5 rounded-full bg-blue-600 text-white font-mono-code text-xs font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono-code font-semibold text-slate-700 uppercase mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Ex: Dr. Mensah Agbeko"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-code font-semibold text-slate-700 uppercase mb-2">
                        Adresse Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="Ex: mensah@epl.tg"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all shadow-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code font-semibold text-slate-700 uppercase mb-2">
                      Sujet du message
                    </label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Ex: Opportunité de collaboration Machine Learning"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code font-semibold text-slate-700 uppercase mb-2">
                      Votre message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Décrivez votre besoin, les détails de votre offre ou vos questions techniques..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all shadow-xs resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Une erreur est survenue lors de l'envoi. Veuillez réessayer ou contacter directement via WhatsApp.</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-mono-code text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50"
                    >
                      {status === 'sending' ? (
                        <span>Envoi en cours...</span>
                      ) : (
                        <>
                          <span>Transmettre le message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
