import React, { useState } from 'react'
import { Shield, Lock, Mail, ArrowLeft, KeyRound, AlertCircle } from 'lucide-react'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'

interface AdminLoginProps {
  onSuccess: () => void
  onCancel: () => void
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onCancel }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')

    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })
        if (error) throw error
        if (data.session) onSuccess()
      } else {
        if (email === 'admin@sakpani.dev' && password === 'admin2026') {
          sessionStorage.setItem('admin_demo_session', 'true')
          onSuccess()
        } else {
          throw new Error('Identifiants incorrects (Mode démo: admin@sakpani.dev / admin2026)')
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Échec de connexion'
      setErrorMsg(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#07090e] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="w-full max-w-md bento-card p-8 rounded-3xl shadow-2xl relative z-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto shadow-xl">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold font-display text-white">
            Portail Administrateur
          </h2>
          <p className="text-xs font-mono-code text-slate-400">
            Session d'authentification réservée à SAKPANI Paguiyedou
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="p-3.5 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5 font-mono-code">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold">Mode Démo Actif :</strong>
              <div className="text-amber-300/80 text-[11px] mt-0.5">
                Identifiants : <code className="bg-amber-900/60 px-1 rounded">admin@sakpani.dev</code> / <code className="bg-amber-900/60 px-1 rounded">admin2026</code>
              </div>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-mono-code">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-mono-code text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              Adresse Email Administrateur
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre.email@exemple.com"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 text-xs font-mono-code transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono-code text-slate-300 mb-1.5 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
              Mot de passe
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 text-xs font-mono-code transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 disabled:opacity-50"
          >
            {loading ? (
              <span className="font-mono-code">VÉRIFICATION DES DROITS...</span>
            ) : (
              <>
                <Shield className="w-4 h-4" />
                <span>Ouvrir la Session</span>
              </>
            )}
          </button>
        </form>

        <div className="pt-2 text-center">
          <button
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 text-xs font-mono-code text-slate-400 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour au portfolio public
          </button>
        </div>
      </div>
    </div>
  )
}
