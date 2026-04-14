import type { Metadata } from 'next'
import { readFileSync } from 'fs'
import { join } from 'path'
import BriefFilters from '@/components/BriefFilters'
import AdInContent from '@/components/ads/AdInContent'

export const metadata: Metadata = {
  title: 'War Image Brief | Real-Time Conflict Intelligence',
  description: 'OSINT-verified image intelligence briefs from active conflict zones for researchers and journalists',
  keywords: 'war OSINT, conflict imagery, military OSINT, open source intelligence, conflict verification, satellite imagery',
}

interface Brief {
  id: string
  credibility: string
  conflict_slug: string
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const briefs: Brief[] = JSON.parse(readFileSync(join(process.cwd(), 'public/data/briefs.json'), 'utf-8'))
  const verifiedCount = briefs.filter(b => b.credibility === 'verified').length
  const conflicts = new Set(briefs.map(b => b.conflict_slug)).size

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950/30 to-slate-900 text-white py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#4f46e515,transparent)]"></div>
        <div className="max-w-7xl mx-auto relative">
          <p className="text-indigo-400 text-xs font-mono uppercase tracking-widest mb-3">🛰 OSINT SATELLITE INDEX</p>
          <h1 className="text-4xl font-extrabold mb-4">War Image Brief</h1>
          <p className="text-slate-300 text-base max-w-2xl mb-8">
            Structured briefs of satellite-verified conflict events. Links to public satellite sources only — no graphic imagery hosted.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-white/10 backdrop-blur rounded-xl px-5 py-3 text-center">
              <div className="text-2xl font-black text-white">{briefs.length}</div>
              <div className="text-xs text-slate-400 mt-0.5">Briefs</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl px-5 py-3 text-center">
              <div className="text-2xl font-black text-white">{conflicts}</div>
              <div className="text-xs text-slate-400 mt-0.5">Conflicts</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl px-5 py-3 text-center">
              <div className="text-2xl font-black text-green-400">{verifiedCount}</div>
              <div className="text-xs text-slate-400 mt-0.5">Verified</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <BriefFilters briefs={briefs as any} locale={locale} />
        <AdInContent />
      </div>
    </div>
  )
}
