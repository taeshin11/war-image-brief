import Link from 'next/link'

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

const credibilityBadge: Record<string, string> = {
  verified: 'bg-green-500/10 text-green-600 ring-1 ring-inset ring-green-500/20',
  likely: 'bg-yellow-500/10 text-yellow-700 ring-1 ring-inset ring-yellow-500/20',
  unconfirmed: 'bg-slate-500/10 text-slate-600 ring-1 ring-inset ring-slate-500/20',
}

const eventTypeBadge: Record<string, string> = {
  'infrastructure-damage': 'bg-red-500/10 text-red-600 ring-1 ring-inset ring-red-500/20',
  'military-buildup': 'bg-blue-500/10 text-blue-600 ring-1 ring-inset ring-blue-500/20',
  'displacement': 'bg-orange-500/10 text-orange-600 ring-1 ring-inset ring-orange-500/20',
  'maritime': 'bg-cyan-500/10 text-cyan-600 ring-1 ring-inset ring-cyan-500/20',
  'airfield': 'bg-purple-500/10 text-purple-600 ring-1 ring-inset ring-purple-500/20',
}

const conflictBadge: Record<string, string> = {
  'ukraine-russia': 'bg-blue-600/10 text-blue-700 ring-1 ring-inset ring-blue-600/20',
  'israel-hamas': 'bg-red-600/10 text-red-700 ring-1 ring-inset ring-red-600/20',
  'israel-hezbollah': 'bg-rose-600/10 text-rose-700 ring-1 ring-inset ring-rose-600/20',
  'sudan': 'bg-yellow-600/10 text-yellow-700 ring-1 ring-inset ring-yellow-600/20',
  'myanmar': 'bg-orange-600/10 text-orange-700 ring-1 ring-inset ring-orange-600/20',
  'yemen': 'bg-green-600/10 text-green-700 ring-1 ring-inset ring-green-600/20',
}

export default function BriefCard({ brief, locale }: { brief: Brief; locale: string }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-5 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 mr-3">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${conflictBadge[brief.conflict_slug] || 'bg-slate-500/10 text-slate-600 ring-1 ring-inset ring-slate-500/20'}`}>
              {brief.conflict}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${eventTypeBadge[brief.event_type] || 'bg-slate-500/10 text-slate-600 ring-1 ring-inset ring-slate-500/20'}`}>
              {brief.event_type.replace(/-/g, ' ')}
            </span>
          </div>
          <h3 className="font-bold text-slate-900 group-hover:text-indigo-700 transition-colors leading-snug">{brief.title}</h3>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 ${credibilityBadge[brief.credibility] || credibilityBadge.unconfirmed}`}>
          {brief.credibility}
        </span>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
        <span>📍 {brief.location}</span>
        <span>·</span>
        <span>{brief.date}</span>
      </div>

      <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">{brief.description}</p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500 flex items-center gap-1">
          🛰 <span className="font-semibold">{brief.satellite_sources?.length || 0}</span> satellite source{brief.satellite_sources?.length !== 1 ? 's' : ''}
        </span>
        <Link href={`/${locale}/brief/${brief.id}`} className="text-indigo-600 text-xs font-bold hover:text-indigo-700 group-hover:underline transition-colors">
          View Brief →
        </Link>
      </div>
    </div>
  )
}
