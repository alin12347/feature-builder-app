import { promises as fs } from 'fs'
import path from 'path'

export async function getFileContent(filePath: string): Promise<string> {
  try {
    return await fs.readFile(filePath, 'utf-8')
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error)
    return ''
  }
}

export async function writeFileContent(filePath: string, content: string): Promise<void> {
  const dir = path.dirname(filePath)
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(filePath, content, 'utf-8')
}

export async function deleteFile(filePath: string): Promise<void> {
  try {
    await fs.unlink(filePath)
  } catch (error) {
    console.error(`Error deleting file ${filePath}:`, error)
  }
}

export async function readDirRecursive(dir: string, maxDepth = 3, currentDepth = 0): Promise<string[]> {
  if (currentDepth >= maxDepth) return []

  const files: string[] = []
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true })

    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue
      if (['node_modules', '.next', 'dist', 'build'].includes(entry.name)) continue

      const fullPath = path.join(dir, entry.name)

      if (entry.isDirectory()) {
        files.push(...(await readDirRecursive(fullPath, maxDepth, currentDepth + 1)))
      } else if (
        ['.ts', '.tsx', '.js', '.jsx', '.json', '.css', '.md'].some((ext) =>
          entry.name.endsWith(ext)
        )
      ) {
        files.push(fullPath)
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error)
  }

  return files
}

export async function getCodebaseStructure(basePath: string): Promise<string> {
  const files = await readDirRecursive(basePath, 3)
  const structure: { [key: string]: string[] } = {}

  for (const file of files) {
    const rel = path.relative(basePath, file)
    const dir = path.dirname(rel)

    if (!structure[dir]) {
      structure[dir] = []
    }
    structure[dir].push(path.basename(file))
  }

  return Object.entries(structure)
    .map(([dir, files]) => `${dir}:\n  ${files.join('\n  ')}`)
    .join('\n\n')
}

export async function createGitCommit(
  repoPath: string,
  message: string,
  changedFiles: string[]
): Promise<{ success: boolean; message: string }> {
  try {
    // This would need simple-git integration
    // For now, return a placeholder
    return {
      success: true,
      message: `Commit would be created: ${message}`,
    }
  } catch (error) {
    return {
      success: false,
      message: `Failed to create commit: ${error}`,
    }
  }
}
