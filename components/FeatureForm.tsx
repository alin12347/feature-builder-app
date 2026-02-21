'use client'

import { useState } from 'react'
import { ChevronRight, Loader2 } from 'lucide-react'

interface FeatureFormProps {
  onSubmit: (title: string, description: string, codebasePath: string) => Promise<void>
  loading: boolean
}

export default function FeatureForm({ onSubmit, loading }: FeatureFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [codebasePath, setCodebasePath] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Feature title is required')
      return
    }

    if (!description.trim()) {
      setError('Feature description is required')
      return
    }

    if (!codebasePath.trim()) {
      setError('Codebase path is required')
      return
    }

    try {
      await onSubmit(title, description, codebasePath)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 border border-slate-700 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-white mb-6">Propose a New Feature</h2>

      <div className="space-y-6">
        {/* Feature Title */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Feature Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Dark mode toggle"
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none transition"
            disabled={loading}
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what you want to build and how it should work..."
            rows={6}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none transition resize-none"
            disabled={loading}
          />
        </div>

        {/* Codebase Path */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Codebase Path</label>
          <input
            type="text"
            value={codebasePath}
            onChange={(e) => setCodebasePath(e.target.value)}
            placeholder="e.g., C:/Users/you/Desktop/copy/rooted-motiom-main"
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none transition"
            disabled={loading}
          />
          <p className="text-xs text-slate-400 mt-1">Absolute path to your project root</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/20 border border-red-800 rounded-lg p-3 text-red-200 text-sm">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600 disabled:opacity-50 text-white font-medium py-3 rounded-lg transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing Feature...
            </>
          ) : (
            <>
              Propose Feature
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
