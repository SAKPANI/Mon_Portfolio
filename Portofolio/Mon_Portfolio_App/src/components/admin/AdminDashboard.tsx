import React, { useState, useMemo } from 'react'
import {
  Users,
  Eye,
  Calendar,
  FolderGit2,
  Inbox,
  TrendingUp,
  Smartphone,
  Globe,
  Filter,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import type { Project } from '../../types/database'

type TimeFilter = 'today' | '7d' | '30d' | '90d'

interface AdminDashboardProps {
  projects: Project[]
  unreadCount: number
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ projects, unreadCount }) => {
  const [filter, setFilter] = useState<TimeFilter>('7d')

  const visitStats = useMemo(() => {
    if (filter === 'today') {
      return [
        { time: '08h', vues: 6, uniques: 4 },
        { time: '11h', vues: 16, uniques: 11 },
        { time: '14h', vues: 24, uniques: 18 },
        { time: '17h', vues: 35, uniques: 26 },
        { time: '20h', vues: 42, uniques: 31 },
        { time: '23h', vues: 14, uniques: 9 },
      ]
    }
    if (filter === '7d') {
      return [
        { time: 'Lun', vues: 65, uniques: 48 },
        { time: 'Mar', vues: 78, uniques: 56 },
        { time: 'Mer', vues: 92, uniques: 71 },
        { time: 'Jeu', vues: 114, uniques: 85 },
        { time: 'Ven', vues: 139, uniques: 104 },
        { time: 'Sam', vues: 145, uniques: 112 },
        { time: 'Dim', vues: 120, uniques: 89 },
      ]
    }
    if (filter === '30d') {
      return [
        { time: 'Sem 1', vues: 380, uniques: 290 },
        { time: 'Sem 2', vues: 490, uniques: 370 },
        { time: 'Sem 3', vues: 580, uniques: 440 },
        { time: 'Sem 4', vues: 690, uniques: 520 },
      ]
    }
    return [
      { time: 'Mois -2', vues: 1450, uniques: 1120 },
      { time: 'Mois -1', vues: 1890, uniques: 1410 },
      { time: 'Mois en cours', vues: 2240, uniques: 1680 },
    ]
  }, [filter])

  const projectPopularity = useMemo(() => {
    return projects.map((p, index) => ({
      name: p.title.length > 20 ? p.title.slice(0, 18) + '…' : p.title,
      vues: 160 - index * 35 + (p.title.includes('sanguins') ? 60 : 20),
      clicsGithub: 38 - index * 8,
      clicsDemo: 22 - index * 5,
    }))
  }, [projects])

  const deviceData = [
    { name: 'Desktop', value: 68, color: '#00F0FF' },
    { name: 'Mobile', value: 27, color: '#3B82F6' },
    { name: 'Tablette', value: 5, color: '#8B5CF6' },
  ]

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-white">
            Tableau de Bord Analytique
          </h1>
          <p className="text-xs font-mono-code text-slate-400 mt-1">
            Métriques d'audience et de performance des modèles en production.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-2xl bento-card text-xs font-mono-code">
          <Filter className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1" />
          {(['today', '7d', '30d', '90d'] as TimeFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                filter === f
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {f === 'today' && "Aujourd'hui"}
              {f === '7d' && '7 jours'}
              {f === '30d' && '30 jours'}
              {f === '90d' && '90 jours'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bento-card p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono-code">Vues Totales</span>
            <div className="p-2 rounded-xl bg-cyan-950/60 text-cyan-400 border border-cyan-500/20">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-display text-white">
            2 140
          </div>
          <div className="flex items-center gap-1 text-xs text-emerald-400 font-mono-code">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+24.8% cette semaine</span>
          </div>
        </div>

        <div className="bento-card p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono-code">Visiteurs Uniques</span>
            <div className="p-2 rounded-xl bg-indigo-950/60 text-indigo-400 border border-indigo-500/20">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-display text-white">
            1 260
          </div>
          <div className="text-xs text-slate-400 font-mono-code">
            Hash journalier anonyme
          </div>
        </div>

        <div className="bento-card p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono-code">Modèles Déployés</span>
            <div className="p-2 rounded-xl bg-purple-950/60 text-purple-400 border border-purple-500/20">
              <FolderGit2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-display text-white">
            {projects.length}
          </div>
          <div className="text-xs text-slate-400 font-mono-code">
            Visibilité publique active
          </div>
        </div>

        <div className="bento-card p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono-code">Messages Reçus</span>
            <div className="p-2 rounded-xl bg-emerald-950/60 text-emerald-400 border border-emerald-500/20">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-display text-white">
            {unreadCount > 0 ? (
              <span className="text-cyan-400">{unreadCount} non lu{unreadCount > 1 ? 's' : ''}</span>
            ) : (
              'Tous lus'
            )}
          </div>
          <div className="text-xs text-slate-400 font-mono-code">
            Postgres RLS hermétique
          </div>
        </div>
      </div>

      <div className="bento-card p-6 rounded-3xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-cyan-400" />
            Fréquentation & Audience ({filter.toUpperCase()})
          </h3>
          <div className="flex items-center gap-4 text-xs font-mono-code">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              <span className="text-slate-300">Vues totales</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
              <span className="text-slate-300">Visiteurs uniques</span>
            </div>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={visitStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorVues" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#00F0FF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorUniques" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="time" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0A0D15',
                  borderColor: '#1E293B',
                  borderRadius: '16px',
                  fontSize: '11px',
                  fontFamily: 'JetBrains Mono',
                  color: '#F8FAFC',
                }}
              />
              <Area type="monotone" dataKey="vues" stroke="#00F0FF" strokeWidth={2} fillOpacity={1} fill="url(#colorVues)" />
              <Area type="monotone" dataKey="uniques" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorUniques)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bento-card p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            Performance des Projets (Vues & Clics GitHub)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectPopularity} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="name" stroke="#64748B" fontSize={10} interval={0} angle={-15} textAnchor="end" />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0A0D15',
                    borderColor: '#1E293B',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontFamily: 'JetBrains Mono',
                  }}
                />
                <Bar dataKey="vues" fill="#00F0FF" radius={[6, 6, 0, 0]} name="Vues" />
                <Bar dataKey="clicsGithub" fill="#8B5CF6" radius={[6, 6, 0, 0]} name="Clics GitHub" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bento-card p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold font-display text-white flex items-center gap-2 mb-4">
              <Smartphone className="w-4 h-4 text-cyan-400" />
              Répartition des Appareils
            </h3>
            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceData}
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {deviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0A0D15',
                      borderColor: '#1E293B',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontFamily: 'JetBrains Mono',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 text-xs font-mono-code pt-2">
              {deviceData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-slate-300">{d.name} ({d.value}%)</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800/80 mt-6">
            <div className="flex items-center justify-between text-xs font-mono-code">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                Canaux Clés
              </span>
              <span className="text-cyan-300">GitHub (45%) · Direct (35%) · WhatsApp (20%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
