'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import FeatureForm from '@/components/FeatureForm'
import ProposalView from '@/components/ProposalView'
import HistoryPanel from '@/components/HistoryPanel'
import type { Feature, Proposal } from '@/lib/types'

export default function Home() {
  const [currentFeature, setCurrentFeature] = useState<Feature | null>(null)
  const [proposal, setProposal] = useState<Proposal | null>(null)
  const [features, setFeatures] = useState<Feature[]>([])
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<'input' | 'analysis' | 'proposal' | 'review'>('input')

  const handleAnalyzeFeature = async (title: string, description: string, codebasePath: string) => {
    setLoading(true)
    try {
      const featureId = Date.now().toString()
      const feature: Feature = {
        id: featureId,
        title,
        description,
        codebasePath,
        status: 'analyzed',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      setCurrentFeature(feature)

      // Call analysis endpoint
      const analysisResponse = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          featureId,
          title,
          description,
          codebasePath,
        }),
      })

      if (!analysisResponse.ok) {
        const error = await analysisResponse.json()
        throw new Error(error.message)
      }

      const proposalData = await analysisResponse.json()
      setProposal(proposalData)
      setStep('proposal')
      toast.success('Analysis complete!')
    } catch (error) {
      console.error('Analysis failed:', error)
      toast.error(error instanceof Error ? error.message : 'Analysis failed')
    } finally {
      setLoading(false)
    }
  }

  const handleApplyChanges = async () => {
    if (!proposal || !currentFeature) return

    setLoading(true)
    try {
      const applyResponse = await fetch('/api/apply-changes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          featureId: currentFeature.id,
          proposal,
          codebasePath: currentFeature.codebasePath,
        }),
      })

      if (!applyResponse.ok) {
        const error = await applyResponse.json()
        throw new Error(error.message)
      }

      const result = await applyResponse.json()

      const updatedFeature: Feature = {
        ...currentFeature,
        status: 'complete',
        updatedAt: new Date().toISOString(),
      }

      setCurrentFeature(updatedFeature)
      setFeatures([updatedFeature, ...features.filter((f) => f.id !== currentFeature.id)])
      setStep('review')
      toast.success('Feature implemented successfully!')
    } catch (error) {
      console.error('Apply failed:', error)
      toast.error(error instanceof Error ? error.message : 'Failed to apply changes')
    } finally {
      setLoading(false)
    }
  }

  const handleNewFeature = () => {
    setCurrentFeature(null)
    setProposal(null)
    setStep('input')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto p-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🚀 Feature Builder</h1>
          <p className="text-slate-400">AI-powered feature proposal and implementation for your codebase</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {step === 'input' && (
              <FeatureForm onSubmit={handleAnalyzeFeature} loading={loading} />
            )}

            {step === 'proposal' && proposal && currentFeature && (
              <ProposalView
                feature={currentFeature}
                proposal={proposal}
                loading={loading}
                onApply={handleApplyChanges}
                onBack={handleNewFeature}
              />
            )}

            {step === 'review' && currentFeature && (
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <div className="text-center">
                  <div className="text-5xl mb-4">✨</div>
                  <h2 className="text-2xl font-bold text-white mb-2">Feature Complete!</h2>
                  <p className="text-slate-400 mb-6">
                    Your feature &quot;{currentFeature.title}&quot; has been successfully implemented.
                  </p>
                  <button
                    onClick={handleNewFeature}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
                  >
                    Create Another Feature
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <HistoryPanel features={features} onSelectFeature={(f) => setCurrentFeature(f)} />
          </div>
        </div>
      </div>
    </div>
  )
}
