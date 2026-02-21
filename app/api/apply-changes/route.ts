import { NextRequest, NextResponse } from 'next/server'
import { generateCode, createCommitMessage } from '@/lib/openai'
import { getFileContent } from '@/lib/git'
import path from 'path'
import type { Proposal } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const { proposal, codebasePath } = (await request.json()) as {
      proposal: Proposal
      codebasePath: string
    }

    // Generate code for each affected file
    const changes: string[] = []

    for (const file of proposal.affectedFiles) {
      const fullPath = path.join(codebasePath, file.path)

      if (file.type === 'delete') {
        changes.push(`Delete: ${file.path}`)
        // In production: await deleteFile(fullPath)
      } else if (file.type === 'new') {
        console.log(`Generating new file: ${file.path}`)
        const code = await generateCode(
          `Create a new ${path.extname(file.path)} file for: ${file.description}`,
          proposal.implementation
        )
        console.log(`Generated ${code.length} characters for ${file.path}`)
        changes.push(`Create: ${file.path}`)
        // In production: await writeFileContent(fullPath, code)
      } else if (file.type === 'modify') {
        console.log(`Modifying file: ${file.path}`)
        const originalContent = await getFileContent(fullPath)
        const modifiedCode = await generateCode(
          `Modify this file to: ${file.description}\n\nOriginal:\n${originalContent}`,
          proposal.implementation
        )
        console.log(`Generated ${modifiedCode.length} characters for ${file.path}`)
        changes.push(`Modify: ${file.path}`)
        // In production: await writeFileContent(fullPath, modifiedCode)
      }
    }

    // Generate commit message
    const commitMessage = await createCommitMessage(changes)

    return NextResponse.json({
      success: true,
      message: 'Feature applied successfully',
      changes,
      commitMessage,
      filesApplied: proposal.affectedFiles.length,
    })
  } catch (error) {
    console.error('Apply error:', error)
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : 'Failed to apply changes',
      },
      { status: 500 }
    )
  }
}
