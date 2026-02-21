export interface Feature {
  id: string
  title: string
  description: string
  status: 'draft' | 'analyzed' | 'planned' | 'building' | 'complete' | 'failed'
  codebasePath: string
  createdAt: string
  updatedAt: string
}

export interface Analysis {
  codebaseStructure: string
  keyFiles: string[]
  patterns: string[]
  frameworks: string[]
  affectedComponents: string[]
}

export interface Proposal {
  featureId: string
  analysis: Analysis
  implementation: string
  affectedFiles: Array<{
    path: string
    type: 'new' | 'modify' | 'delete'
    description: string
  }>
  estimatedComplexity: 'simple' | 'moderate' | 'complex'
}

export interface CodeChange {
  filePath: string
  originalContent: string
  newContent: string
  type: 'new' | 'modify' | 'delete'
}

export interface TestSuite {
  testFile: string
  tests: Array<{
    name: string
    code: string
  }>
}

export interface FeatureHistory {
  features: Feature[]
  currentPath: string
}
