'use client'

import { Clock, CheckCircle, AlertCircle } from 'lucide-react'
import type { Feature } from '@/lib/types'

interface HistoryPanelProps {
  features: Feature[]
  onSelectFeature: (feature: Feature) => void
}

export default function HistoryPanel({ features, onSelectFeature }: HistoryPanelProps) {
  const getStatusIcon = (status: Feature['status']) => {
    switch (status) {
      case 'complete':
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-400" />
      default:
        return <Clock className="w-4 h-4 text-blue-400" />
    }
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 sticky top-4 h-fit">
      <h3 className="text-lg font-semibold text-white mb-4">Feature History</h3>

      {features.length === 0 ? (
        <p className="text-slate-400 text-sm">No features yet. Start by proposing a new one!</p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {features.map((feature) => (
            <button
              key={feature.id}
              onClick={() => onSelectFeature(feature)}
              className="w-full text-left p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 border border-slate-600 transition group"
            >
              <div className="flex items-start gap-2">
                {getStatusIcon(feature.status)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white group-hover:text-blue-300 transition truncate">
                    {feature.title}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {new Date(feature.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
