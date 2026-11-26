import React from 'react'
import { ShieldCheck, Database, Key, CheckCircle2, AlertTriangle, FileCode } from 'lucide-react'
import { isSupabaseConfigured } from '../../lib/supabase'

export const AdminSettings: React.FC = () => {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif-fraunces text-white">
          Configuration & Sécurité
        </h1>
        <p className="text-xs font-mono-code text-slate-400 mt-1">
          Paramètres du backend Supabase, politiques Row Level Security (RLS) et variables de déploiement.
        </p>
      </div>

      {/* État de la connexion Supabase */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800/80 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-serif-fraunces">
                Statut de la Base de Données
              </h3>
              <p className="text-xs font-mono-code text-slate-400">PostgreSQL via Supabase Cloud</p>
            </div>
          </div>

          <div>
            {isSupabaseConfigured ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 text-xs font-mono-code font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Opérationnel
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/60 text-amber-300 border border-amber-500/30 text-xs font-mono-code">
                <AlertTriangle className="w-3.5 h-3.5" />
                Pré-configuré (Mode Démo Local)
              </span>
            )}
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed font-mono-code">
          {isSupabaseConfigured
            ? 'Les requêtes clients sont sécurisées par Row Level Security (RLS). Vos tables de statistiques et messages sont hermétiques aux accès non autorisés.'
            : "Pour connecter votre instance Supabase de production, renseignez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans votre fichier .env. Aucune clé de service secrète n'est requise dans le frontend."}
        </p>
      </div>

      {/* Guide des Politiques RLS */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800/80 space-y-4">
        <h3 className="text-base font-bold text-white font-serif-fraunces flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Politiques Row Level Security (RLS) appliquées
        </h3>

        <div className="space-y-3 text-xs font-mono-code">
          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="font-semibold text-cyan-300">Table projects</span>
              <div className="text-[11px] text-slate-400">Public: SELECT si is_active=true | Admin: CRUD total</div>
            </div>
            <span className="text-emerald-400">Actif ✓</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="font-semibold text-cyan-300">Table messages</span>
              <div className="text-[11px] text-slate-400">Public: INSERT uniquement | Admin: SELECT, UPDATE, DELETE</div>
            </div>
            <span className="text-emerald-400">Actif ✓</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="font-semibold text-cyan-300">Table page_views & events</span>
              <div className="text-[11px] text-slate-400">Public: INSERT anonymisé | Admin: Agrégation & métriques</div>
            </div>
            <span className="text-emerald-400">Actif ✓</span>
          </div>
        </div>
      </div>

      {/* Fichier de migration SQL fourni */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800/80 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-white font-serif-fraunces">
          <FileCode className="w-4 h-4 text-cyan-400" />
          Script de migration SQL prêt à l'emploi
        </div>
        <p className="text-xs font-mono-code text-slate-400">
          Un fichier SQL complet contenant toutes les tables, index, contraintes et politiques RLS a été généré dans le projet sous :
          <br />
          <code className="text-cyan-300 bg-slate-900 px-2 py-1 rounded inline-block mt-2">
            supabase/migrations/20261125_init_schema.sql
          </code>
        </p>
      </div>
    </div>
  )
}
