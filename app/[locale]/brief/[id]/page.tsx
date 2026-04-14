import { readFileSync } from 'fs'
import { join } from 'path'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import SourceLink from '@/components/SourceLink'

interface Brief {
  id: string
  date: string
  title: string
  conflict: string
  conflict_slug: string
  location: string
  coordinates: { lat: number; lng: number }
  event_type: string
  description: string
  satellite_sources: Array<{ name: string; url: string; type: string }>
  verified_by: string[]
  tags: string[]
  credibility: string
  last_updated: string
}

export async function generateStaticParams() {
  const briefs: Brief[] = JSON.parse(readFileSync(join(process.cwd(), 'public/data/briefs.json'), 'utf-8'))
  return briefs.map(b => ({ id: b.id }))
}

const credibilityStyles: Record<string, string> = {
  verified: 'bg-green-500/10 text-green-600 ring-1 ring-inset ring-green-500/20',
  likely: 'bg-yellow-500/10 text-yellow-700 ring-1 ring-inset ring-yellow-500/20',
  unconfirmed: 'bg-slate-500/10 text-slate-600 ring-1 ring-inset ring-slate-500/20',
}

export default async function BriefPage({ params }: { params: Promise<{ id: string; locale: string }> }) {
  const { id, locale } = await params
  const briefs: Brief[] = JSON.parse(readFileSync(join(process.cwd(), 'public/data/briefs.json'), 'utf-8'))
  const brief = briefs.find(b => b.id === id)
  if (!brief) notFound()

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex items-center gap-2 mb-6 text-sm text-slate-500">
        <Link href={`/${locale}`} className="hover:text-indigo-600 transition-colors">Home</Link>
        <span>›</span>
        <Link href={`/${locale}/conflict/${brief.conflict_slug}`} className="hover:text-indigo-600 transition-colors">{brief.conflict}</Link>
        <span>›</span>
        <span className="text-slate-400 truncate max-w-xs">{brief.title}</span>
      </div>

      <div className="mb-6">
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <span className="text-slate-400 text-sm">{brief.date}</span>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${credibilityStyles[brief.credibility] || credibilityStyles.unconfirmed}`}>
            {brief.credibility}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 ring-1 ring-inset ring-indigo-500/20 capitalize">
            {brief.event_type.replace(/-/g, ' ')}
          </span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 mb-2">{brief.title}</h1>
        <p className="text-slate-500 text-sm">📍 {brief.location} ({brief.coordinates.lat.toFixed(2)}, {brief.coordinates.lng.toFixed(2)})</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-700 mb-6">
        <strong>No imagery displayed.</strong> The links below point to external satellite imagery platforms.
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
        <p className="text-slate-700 leading-relaxed">{brief.description}</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-slate-900 mb-4">Satellite Sources ({brief.satellite_sources.length})</h2>
        <div className="space-y-3">
          {brief.satellite_sources.map((s, i) => <SourceLink key={i} source={s} />)}
        </div>
      </div>

      {brief.verified_by.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-6">
          <h3 className="font-bold text-slate-800 text-sm mb-3">Verified / Reported By</h3>
          <div className="flex flex-wrap gap-2">
            {brief.verified_by.map(v => (
              <span key={v} className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-500/10 text-green-600 ring-1 ring-inset ring-green-500/20">{v}</span>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-1.5 mb-4">
        {brief.tags.map(t => (
          <span key={t} className="bg-slate-100 text-slate-600 text-xs px-2.5 py-0.5 rounded-full">#{t}</span>
        ))}
      </div>

      <p className="text-xs text-slate-400 mb-6">Last updated: {brief.last_updated}</p>

      <Link href={`/${locale}`} className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold transition-colors">
        ← Back to all briefs
      </Link>
    </div>
  )
}
