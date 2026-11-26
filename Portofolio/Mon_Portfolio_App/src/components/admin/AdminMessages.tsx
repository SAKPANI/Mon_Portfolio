import React, { useState } from 'react'
import {
  Inbox,
  Mail,
  Star,
  Archive,
  Trash2,
  CheckCircle2,
  Calendar,
  Reply,
} from 'lucide-react'
import type { Message } from '../../types/database'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'

interface AdminMessagesProps {
  messages: Message[]
  onMessagesChange: (updated: Message[]) => void
}

export const AdminMessages: React.FC<AdminMessagesProps> = ({ messages, onMessagesChange }) => {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(
    messages.length > 0 ? messages[0] : null
  )
  const [filter, setFilter] = useState<'all' | 'unread' | 'important' | 'archived'>('all')

  const filteredMessages = messages.filter((m) => {
    if (filter === 'unread') return m.status === 'unread'
    if (filter === 'important') return m.is_important
    if (filter === 'archived') return m.status === 'archived'
    return m.status !== 'archived'
  })

  const handleMarkStatus = async (id: string, status: 'read' | 'unread' | 'archived') => {
    const updated = messages.map((m) => (m.id === id ? { ...m, status } : m))
    onMessagesChange(updated)
    if (selectedMessage?.id === id) {
      setSelectedMessage({ ...selectedMessage, status })
    }

    if (isSupabaseConfigured) {
      await supabase.from('messages').update({ status }).eq('id', id)
    }
  }

  const handleToggleImportant = async (id: string) => {
    const target = messages.find((m) => m.id === id)
    if (!target) return
    const updated = messages.map((m) =>
      m.id === id ? { ...m, is_important: !m.is_important } : m
    )
    onMessagesChange(updated)
    if (selectedMessage?.id === id) {
      setSelectedMessage({ ...selectedMessage, is_important: !target.is_important })
    }

    if (isSupabaseConfigured) {
      await supabase
        .from('messages')
        .update({ is_important: !target.is_important })
        .eq('id', id)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer définitivement ce message ?')) return
    const updated = messages.filter((m) => m.id !== id)
    onMessagesChange(updated)
    if (selectedMessage?.id === id) {
      setSelectedMessage(updated[0] || null)
    }

    if (isSupabaseConfigured) {
      await supabase.from('messages').delete().eq('id', id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif-fraunces text-white">
            Boîte de réception des messages
          </h1>
          <p className="text-xs font-mono-code text-slate-400 mt-1">
            Consultez les prises de contact et propositions transmises via votre portfolio.
          </p>
        </div>

        {/* Filtres de vue */}
        <div className="flex items-center gap-1 p-1 rounded-xl glass-panel border border-slate-800 text-xs font-mono-code">
          {(['all', 'unread', 'important', 'archived'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                filter === tab
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'all' && 'Tous'}
              {tab === 'unread' && 'Non lus'}
              {tab === 'important' && 'Favoris'}
              {tab === 'archived' && 'Archivés'}
            </button>
          ))}
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="glass-panel p-16 rounded-2xl border border-slate-800 text-center space-y-3">
          <Inbox className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white font-serif-fraunces">Aucun message pour le moment</h3>
          <p className="text-xs font-mono-code text-slate-400 max-w-sm mx-auto">
            Les prises de contact des visiteurs apparaîtront ici de manière sécurisée et confidentielle.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Liste des messages (gauche) */}
          <div className="lg:col-span-5 space-y-2">
            {filteredMessages.map((msg) => {
              const isSelected = selectedMessage?.id === msg.id
              return (
                <div
                  key={msg.id}
                  onClick={() => {
                    setSelectedMessage(msg)
                    if (msg.status === 'unread') handleMarkStatus(msg.id, 'read')
                  }}
                  className={`p-4 rounded-2xl glass-panel border cursor-pointer transition-all ${
                    isSelected
                      ? 'border-cyan-500/60 bg-slate-900/90 shadow-md shadow-cyan-500/10'
                      : 'border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-semibold text-sm text-white truncate">{msg.name}</span>
                    <span className="text-[10px] font-mono-code text-slate-500 shrink-0">
                      {new Date(msg.created_at).toLocaleDateString('fr-FR')}
                    </span>
                  </div>

                  <div className="text-xs font-medium text-cyan-400 truncate mb-1">
                    {msg.subject || 'Sans objet'}
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {msg.message}
                  </p>

                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-800/60 text-xs">
                    <span
                      className={`text-[10px] font-mono-code px-2 py-0.5 rounded ${
                        msg.status === 'unread'
                          ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/30 font-bold'
                          : 'text-slate-500'
                      }`}
                    >
                      {msg.status === 'unread' ? 'Non lu' : 'Lu'}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleToggleImportant(msg.id)
                      }}
                      className={`p-1 rounded ${
                        msg.is_important ? 'text-amber-400' : 'text-slate-600 hover:text-slate-400'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Détail du message sélectionné (droite) */}
          <div className="lg:col-span-7">
            {selectedMessage ? (
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800/80 space-y-6">
                {/* En-tête du message */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
                  <div>
                    <h3 className="text-xl font-bold font-serif-fraunces text-white">
                      {selectedMessage.subject || 'Demande de contact'}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-xs font-mono-code text-slate-400">
                      <span className="text-slate-200 font-semibold">{selectedMessage.name}</span>
                      <span>·</span>
                      <a
                        href={`mailto:${selectedMessage.email}`}
                        className="text-cyan-400 hover:underline flex items-center gap-1"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {selectedMessage.email}
                      </a>
                    </div>
                  </div>

                  {/* Actions rapides */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleToggleImportant(selectedMessage.id)}
                      className={`p-2 rounded-xl border border-slate-800 ${
                        selectedMessage.is_important
                          ? 'text-amber-400 bg-amber-950/40 border-amber-500/30'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Marquer comme important"
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                    <button
                      onClick={() => handleMarkStatus(selectedMessage.id, 'archived')}
                      className="p-2 rounded-xl border border-slate-800 text-slate-400 hover:text-cyan-300"
                      title="Archiver"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(selectedMessage.id)}
                      className="p-2 rounded-xl border border-slate-800 text-slate-400 hover:text-rose-400"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Métadonnées date */}
                <div className="flex items-center gap-2 text-xs font-mono-code text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Reçu le {new Date(selectedMessage.created_at).toLocaleString('fr-FR')}</span>
                </div>

                {/* Corps du message */}
                <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                  {selectedMessage.message}
                </div>

                {/* Réponse rapide par email client */}
                <div className="pt-2">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject || 'Contact Portfolio')}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs font-mono-code shadow-md shadow-cyan-600/30 transition-all"
                  >
                    <Reply className="w-4 h-4" />
                    Répondre directement par Email
                  </a>
                </div>
              </div>
            ) : (
              <div className="glass-panel p-12 rounded-2xl border border-slate-800 text-center text-slate-500 text-xs font-mono-code">
                Sélectionnez un message dans la liste pour afficher son contenu complet.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
