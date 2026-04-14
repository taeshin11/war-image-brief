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
  verified: 'bg-green-100 text-green-800 border-green-200',
  likely: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  unconfirmed: 'bg-gray-100 text-gray-700 border-gray-200',
}

export default async function BriefPage({ params }: { params: Promise<{ id: string; locale: string }> }) {
  const { id, locale } = await params
  const briefs: Brief[] = JSON.parse(readFileSync(join(process.cwd(), 'public/data/briefs.json'), 'utf-8'))
  const brief = briefs.find(b => b.id === id)
  if (!brief) notFound()

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <Link href={`/${locale}`} className="text-blue-600 hover:underline text-sm">Home</Link>
        <span className="text-gray-400">/</span>
        <Link href={`/${locale}/conflict/${brief.conflict_slug}`} className="text-blue-600 hover:underline text-sm">{brief.conflict}</Link>
        <span className="text-gray-400">/</span>
        <span className="text-sm text-gray-500 truncate max-w-xs">{brief.title}</span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-gray-500">{brief.date}</span>
          <span className={`text-sm font-medium px-3 py-1 rounded-full border ${credibilityStyles[brief.credibility] || 'bg-gray-100 text-gray-600'}`}>
            {brief.credibility}
          </span>
          <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{brief.event_type.replace(/-/g, ' ')}</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{brief.title}</h1>
        <p className="text-gray-500 text-sm">{brief.location} ({brief.coordinates.lat.toFixed(2)}, {brief.coordinates.lng.toFixed(2)})</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-700">
        No imagery is displayed on this page. The links below point to external satellite imagery platforms.
      </div>

      <p className="text-gray-700 leading-relaxed">{brief.description}</p>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-800">Satellite Sources ({brief.satellite_sources.length})</h2>
        {brief.satellite_sources.map((s, i) => <SourceLink key={i} source={s} />)}
      </div>

      {brief.verified_by.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Verified/Reported By</h3>
          <div className="flex flex-wrap gap-2">
            {brief.verified_by.map(v => <span key={v} className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full border border-green-200">{v}</span>)}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-1">
        {brief.tags.map(t => <span key={t} className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded">#{t}</span>)}
      </div>

      <p className="text-xs text-gray-400">Last updated: {brief.last_updated}</p>

      <Link href={`/${locale}`} className="inline-block text-blue-600 hover:underline text-sm">← Back to all briefs</Link>
    </div>
  )
}
