import { GoogleGenerativeAI } from '@google/generative-ai'
import type { Analysis } from './types'

const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
const model = client.getGenerativeModel({ model: 'gemini-2.0-flash-exp' })

export async function analyzeCodebase(codebaseStructure: string, featureDescription: string): Promise<Analysis> {
  const prompt = `You are a senior software architect. Analyze this codebase structure and the requested feature, then provide a structured analysis.

Codebase Structure:
${codebaseStructure}

Requested Feature:
${featureDescription}

Provide your analysis in JSON format with these fields:
{
  "codebaseStructure": "Brief summary of the codebase architecture",
  "keyFiles": ["list", "of", "important", "files"],
  "patterns": ["list", "of", "detected", "patterns"],
  "frameworks": ["list", "of", "frameworks", "detected"],
  "affectedComponents": ["list", "of", "components", "that", "will", "be", "affected"]
}

Return ONLY valid JSON, no markdown or explanations.`

  const result = await model.generateContent(prompt)
  const text = result.response.text()

  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No JSON found')
    return JSON.parse(jsonMatch[0])
  } catch (error) {
    console.error('Failed to parse Gemini response:', text)
    return {
      codebaseStructure: 'Unable to analyze structure',
      keyFiles: [],
      patterns: [],
      frameworks: [],
      affectedComponents: [],
    }
  }
}

export async function generateImplementationPlan(
  analysis: Analysis,
  featureDescription: string,
  codebaseContext: string
): Promise<string> {
  const prompt = `You are an expert software architect. Based on this analysis, create a detailed implementation plan.

Feature Request:
${featureDescription}

Codebase Analysis:
${JSON.stringify(analysis, null, 2)}

Codebase Context:
${codebaseContext}

Provide a detailed step-by-step implementation plan covering:
1. Files to create/modify
2. Key changes needed
3. Integration points
4. Testing strategy
5. Potential risks and mitigations

Be specific and actionable.`

  const result = await model.generateContent(prompt)
  return result.response.text()
}

export async function reviewCode(code: string, context: string): Promise<string> {
  const prompt = `Review this code for quality, security, and best practices:

Code:
${code}

Context:
${context}

Provide feedback on:
1. Code quality
2. Performance concerns
3. Security issues
4. Best practice violations
5. Improvements needed`

  const result = await model.generateContent(prompt)
  return result.response.text()
}
