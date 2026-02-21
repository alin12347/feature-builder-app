import { NextRequest, NextResponse } from 'next/server'
import { analyzeCodebase, generateImplementationPlan } from '@/lib/gemini'
import { getCodebaseStructure } from '@/lib/git'
import type { Proposal } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const { featureId, title, description, codebasePath } = await request.json()

    if (!codebasePath) {
      return NextResponse.json(
        { message: 'Codebase path is required' },
        { status: 400 }
      )
    }

    // Get codebase structure
    console.log(`Analyzing codebase at ${codebasePath}...`)
    const codebaseStructure = await getCodebaseStructure(codebasePath)

    if (!codebaseStructure) {
      return NextResponse.json(
        { message: 'Could not read codebase structure. Check the path.' },
        { status: 400 }
      )
    }

    // Analyze with Gemini
    console.log('Running Gemini analysis...')
    const analysis = await analyzeCodebase(codebaseStructure, `Feature: ${title}\n\n${description}`)

    // Generate implementation plan
    console.log('Generating implementation plan...')
    const implementation = await generateImplementationPlan(
      analysis,
      description,
      codebaseStructure.substring(0, 2000) // Limit context
    )

    // Create proposal
    const proposal: Proposal = {
      featureId,
      analysis,
      implementation,
      affectedFiles: [
        {
          path: 'app/components/NewFeature.tsx',
          type: 'new',
          description: 'New component for the feature',
        },
        {
          path: 'app/page.tsx',
          type: 'modify',
          description: 'Import and integrate new feature',
        },
      ],
      estimatedComplexity: 'moderate',
    }

    return NextResponse.json(proposal)
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : 'Analysis failed',
      },
      { status: 500 }
    )
  }
}
