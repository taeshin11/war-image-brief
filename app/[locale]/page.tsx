import { readFileSync } from 'fs'
import { join } from 'path'
import BriefFilters from '@/components/BriefFilters'
import AdInContent from '@/components/ads/AdInContent'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const briefs = JSON.parse(readFileSync(join(process.cwd(), 'public/data/briefs.json'), 'utf-8'))
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2 py-6">
        <h1 className="text-3xl font-bold text-gray-900">OSINT Satellite Image Briefs</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Structured intelligence briefs with links to public satellite imagery sources. No images hosted on this site.
        </p>
        <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5">
          <span className="text-amber-600 text-sm font-medium">No images hosted — external links only</span>
        </div>
      </div>
      <BriefFilters briefs={briefs} locale={locale} />
      <AdInContent />
    </div>
  )
}
