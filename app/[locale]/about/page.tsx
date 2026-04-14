import Link from 'next/link'

export default function AboutPage({ params: _params }: { params: Promise<{ locale: string }> }) {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">About War Image Brief</h1>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-red-700">No-Image Policy</h2>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 font-medium">This site does not host, display, or serve any satellite imagery or photographs.</p>
          <p className="text-red-700 text-sm mt-2">
            All satellite imagery links point to external platforms (Sentinel Hub, Planet Labs, UNOSAT, etc.).
            War Image Brief provides structured text briefs and links only.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-800">What We Do</h2>
        <p className="text-gray-700">
          War Image Brief curates OSINT satellite imagery analysis into structured text briefs.
          Each brief describes what analysts have observed, links to the source imagery platforms,
          and rates the credibility of the assessment.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-800">Credibility Ratings</h2>
        <div className="space-y-2">
          <div className="flex items-start gap-3">
            <span className="shrink-0 bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">Verified</span>
            <p className="text-sm text-gray-600">Confirmed by multiple independent sources including official statements or multiple OSINT analysts.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="shrink-0 bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full">Likely</span>
            <p className="text-sm text-gray-600">Reported by credible OSINT analysts but not independently confirmed. High probability based on available evidence.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="shrink-0 bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">Unconfirmed</span>
            <p className="text-sm text-gray-600">Based on single source or preliminary analysis. Should be treated as unverified intelligence.</p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-800">Methodology</h2>
        <p className="text-gray-600 text-sm">
          Briefs are compiled from publicly available OSINT analysis, official statements, and open satellite imagery platforms.
          We do not conduct original satellite analysis. Sources include Bellingcat, ISW, UNOSAT, ACLED, and academic institutions.
        </p>
      </section>

      <Link href="/" className="inline-block text-blue-600 hover:underline">← Back to briefs</Link>
    </div>
  )
}
