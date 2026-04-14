interface Source {
  name: string
  url: string
  type: string
}

const typeColors: Record<string, string> = {
  free: 'bg-green-100 text-green-700',
  commercial: 'bg-blue-100 text-blue-700',
}

export default function SourceLink({ source }: { source: Source }) {
  return (
    <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
      <div className="flex items-center gap-2">
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeColors[source.type] || 'bg-gray-100 text-gray-600'}`}>
          {source.type}
        </span>
        <span className="text-sm font-medium text-gray-800">{source.name}</span>
      </div>
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium text-blue-600 hover:text-blue-800"
      >
        Open ↗
      </a>
    </div>
  )
}
