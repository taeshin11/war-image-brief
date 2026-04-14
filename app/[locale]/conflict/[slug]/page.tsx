import { readFileSync } from 'fs'
import { join } from 'path'
import BriefCard from '@/components/BriefCard'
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

export async function generateStaticParams() {
  const briefs: Brief[] = JSON.parse(readFileSync(join(process.cwd(), 'public/data/briefs.json'), 'utf-8'))
  const slugs = new Set(briefs.map(b => b.conflict_slug))
  return Array.from(slugs).map(slug => ({ slug }))
}

export default async function ConflictPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params
  const briefs: Brief[] = JSON.parse(readFileSync(join(process.cwd(), 'public/data/briefs.json'), 'utf-8'))
  const filtered = briefs.filter(b => b.conflict_slug === slug)
  const conflictName = filtered[0]?.conflict || slug.replace(/-/g, ' ')
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Link href={`/${locale}`} className="text-blue-600 hover:underline text-sm">Home</Link>
        <span className="text-gray-400">/</span>
        <span className="text-sm font-medium">{conflictName}</span>
      </div>
      <h1 className="text-2xl font-bold capitalize">{conflictName} Briefs</h1>
      <p className="text-gray-500 text-sm">{filtered.length} OSINT briefs for this conflict</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(b => <BriefCard key={b.id} brief={b} locale={locale} />)}
      </div>
    </div>
  )
}
