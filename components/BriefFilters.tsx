'use client'
import { useState, useMemo } from 'react'
import BriefCard from './BriefCard'

interface Brief {
  id: string
  date: string
  title: string
  conflict: string
  conflict_slug: string
  location: string
  event_type: string
  description: string
  satellite_sources: Array<{ name: string; url: string; type: string }>
  verified_by: string[]
  tags: string[]
  credibility: string
  last_updated: string
}

const EVENT_TYPES = ['all', 'infrastructure-damage', 'military-buildup', 'displacement', 'maritime', 'airfield']
const CREDIBILITIES = ['all', 'verified', 'likely', 'unconfirmed']

export default function BriefFilters({ briefs, locale }: { briefs: Brief[]; locale: string }) {
  const [search, setSearch] = useState('')
  const [eventType, setEventType] = useState('all')
  const [credibility, setCredibility] = useState('all')

  const filtered = useMemo(() => {
    return briefs.filter(b => {
      const q = search.toLowerCase()
      const matchSearch = !q || b.title.toLowerCase().includes(q) || b.conflict.toLowerCase().includes(q) || b.location.toLowerCase().includes(q) || b.tags.some(t => t.includes(q))
      const matchType = eventType === 'all' || b.event_type === eventType
      const matchCred = credibility === 'all' || b.credibility === credibility
      return matchSearch && matchType && matchCred
    })
  }, [briefs, search, eventType, credibility])

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-1 flex items-center gap-2 max-w-2xl mx-auto my-6">
        <div className="pl-4 text-slate-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search briefs by title, conflict, or location..."
          className="flex-1 py-3 text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none text-base"
        />
        {search && (
          <button onClick={() => setSearch('')} className="pr-3 text-slate-400 hover:text-slate-600 transition-colors text-lg leading-none">
            ✕
          </button>
        )}
      </div>

      {/* Event Type Filters */}
      <div className="flex flex-wrap gap-2 justify-center">
        {EVENT_TYPES.map(t => (
          <button
            key={t}
            onClick={() => setEventType(t)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize ${
              eventType === t
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-700'
            }`}
          >
            {t === 'all' ? 'All Types' : t.replace(/-/g, ' ')}
          </button>
        ))}
      </div>

      {/* Credibility Filters */}
      <div className="flex flex-wrap gap-2 justify-center">
        {CREDIBILITIES.map(c => (
          <button
            key={c}
            onClick={() => setCredibility(c)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize ${
              credibility === c
                ? 'bg-slate-800 text-white shadow-lg shadow-slate-500/25'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:text-slate-800'
            }`}
          >
            {c === 'all' ? 'All Credibility' : c}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-500 text-center">{filtered.length} brief{filtered.length !== 1 ? 's' : ''} found</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(b => <BriefCard key={b.id} brief={b} locale={locale} />)}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <div className="text-4xl mb-3">🛰</div>
          <p className="font-medium">No briefs match your filters.</p>
        </div>
      )}
    </div>
  )
}
