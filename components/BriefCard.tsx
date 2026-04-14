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

const credibilityStyles: Record<string, string> = {
  verified: 'bg-green-100 text-green-800',
  likely: 'bg-yellow-100 text-yellow-800',
  unconfirmed: 'bg-gray-100 text-gray-700',
}

const eventTypeColors: Record<string, string> = {
  'infrastructure-damage': 'bg-red-100 text-red-700',
  'military-buildup': 'bg-blue-100 text-blue-700',
  'displacement': 'bg-orange-100 text-orange-700',
  'maritime': 'bg-cyan-100 text-cyan-700',
  'airfield': 'bg-purple-100 text-purple-700',
}

const conflictColors: Record<string, string> = {
  'ukraine-russia': 'bg-blue-600',
  'israel-hamas': 'bg-red-600',
  'israel-hezbollah': 'bg-rose-600',
  'sudan': 'bg-yellow-600',
  'myanmar': 'bg-orange-600',
  'yemen': 'bg-green-600',
  'china-taiwan': 'bg-purple-600',
  'iran-israel': 'bg-indigo-600',
  'ethiopia': 'bg-teal-600',
}

export default function BriefCard({ brief, locale }: { brief: Brief; locale: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-gray-400">{brief.date}</span>
            <span className={`text-xs font-medium text-white px-2 py-0.5 rounded-full ${conflictColors[brief.conflict_slug] || 'bg-gray-500'}`}>
              {brief.conflict}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 text-sm leading-snug">{brief.title}</h3>
          <p className="text-xs text-gray-500 mt-0.5">{brief.location}</p>
        </div>
        <div className="flex flex-col gap-1 items-end shrink-0">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${credibilityStyles[brief.credibility] || 'bg-gray-100 text-gray-600'}`}>
            {brief.credibility}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${eventTypeColors[brief.event_type] || 'bg-gray-100 text-gray-600'}`}>
            {brief.event_type.replace(/-/g, ' ')}
          </span>
        </div>
      </div>
      <p className="text-xs text-gray-600 line-clamp-3">{brief.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-blue-600">{brief.satellite_sources.length} satellite source{brief.satellite_sources.length !== 1 ? 's' : ''}</span>
        <Link href={`/${locale}/brief/${brief.id}`} className="text-xs font-medium text-blue-600 hover:text-blue-800">
          View Brief →
        </Link>
      </div>
    </div>
  )
}
