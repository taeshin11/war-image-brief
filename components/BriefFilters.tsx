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
      <div className="space-y-3">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search briefs..."
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex flex-wrap gap-2">
          {EVENT_TYPES.map(t => (
            <button key={t} onClick={() => setEventType(t)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${eventType === t ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {t === 'all' ? 'All Types' : t.replace(/-/g, ' ')}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {CREDIBILITIES.map(c => (
            <button key={c} onClick={() => setCredibility(c)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${credibility === c ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {c === 'all' ? 'All Credibility' : c}
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500">{filtered.length} briefs</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(b => <BriefCard key={b.id} brief={b} locale={locale} />)}
      </div>
      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-400">No briefs match your filters.</div>
      )}
    </div>
  )
}
