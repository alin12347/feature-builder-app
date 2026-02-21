'use client'

import { Loader2, ChevronLeft, Check } from 'lucide-react'
import type { Feature, Proposal } from '@/lib/types'

interface ProposalViewProps {
  feature: Feature
  proposal: Proposal
  loading: boolean
  onApply: () => Promise<void>
  onBack: () => void
}

export default function ProposalView({
  feature,
  proposal,
  loading,
  onApply,
  onBack,
}: ProposalViewProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between bg-slate-800 border border-slate-700 rounded-lg p-6">
        <div>
          <h2 className="text-2xl font-bold text-white">{feature.title}</h2>
          <p className="text-slate-400 mt-2">{feature.description}</p>
        </div>
        <div
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            proposal.estimatedComplexity === 'simple'
              ? 'bg-green-900/30 text-green-200'
              : proposal.estimatedComplexity === 'moderate'
                ? 'bg-yellow-900/30 text-yellow-200'
                : 'bg-red-900/30 text-red-200'
          }`}
        >
          {proposal.estimatedComplexity.charAt(0).toUpperCase() +
            proposal.estimatedComplexity.slice(1)}{' '}
          Complexity
        </div>
      </div>

      {/* Analysis Summary */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Codebase Analysis</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-slate-400 mb-2">Detected Frameworks</p>
            <div className="flex flex-wrap gap-2">
              {proposal.analysis.frameworks.map((fw) => (
                <span key={fw} className="bg-slate-700 text-slate-200 px-2 py-1 rounded text-xs">
                  {fw}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm text-slate-400 mb-2">Patterns Detected</p>
            <div className="flex flex-wrap gap-2">
              {proposal.analysis.patterns.slice(0, 3).map((pattern) => (
                <span key={pattern} className="bg-slate-700 text-slate-200 px-2 py-1 rounded text-xs">
                  {pattern}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Plan */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Implementation Plan</h3>
        <div className="prose prose-invert max-w-none text-sm">
          <p className="text-slate-300 whitespace-pre-wrap">{proposal.implementation}</p>
        </div>
      </div>

      {/* Affected Files */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Files to Modify</h3>
        <div className="space-y-3">
          {proposal.affectedFiles.map((file, idx) => (
            <div key={idx} className="bg-slate-700/50 rounded-lg p-3 border border-slate-600">
              <div className="flex items-start gap-3">
                <div
                  className={`px-2 py-1 rounded text-xs font-medium mt-0.5 ${
                    file.type === 'new'
                      ? 'bg-green-900/30 text-green-200'
                      : file.type === 'modify'
                        ? 'bg-blue-900/30 text-blue-200'
                        : 'bg-red-900/30 text-red-200'
                  }`}
                >
                  {file.type.toUpperCase()}
                </div>
                <div className="flex-1">
                  <p className="text-white font-mono text-sm">{file.path}</p>
                  <p className="text-slate-400 text-xs mt-1">{file.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          disabled={loading}
          className="flex-1 border border-slate-600 hover:border-slate-500 text-slate-300 font-medium py-3 rounded-lg transition flex items-center justify-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        <button
          onClick={onApply}
          disabled={loading}
          className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-600 disabled:opacity-50 text-white font-medium py-3 rounded-lg transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Applying Changes...
            </>
          ) : (
            <>
              <Check className="w-4 h-4" />
              Apply Changes
            </>
          )}
        </button>
      </div>
    </div>
  )
}
