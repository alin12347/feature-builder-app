import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateCode(prompt: string, context: string): Promise<string> {
  const message = await client.messages.create({
    model: 'gpt-4o',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: `You are an expert TypeScript/React developer. Generate production-ready code based on this request:\n\n${prompt}\n\nContext about the codebase:\n${context}\n\nReturn ONLY the code, with no markdown formatting, comments, or explanations.`,
      },
    ],
  })

  const textContent = message.content.find((c) => c.type === 'text')
  if (!textContent || textContent.type !== 'text') {
    throw new Error('No text response from OpenAI')
  }

  return textContent.text
}

export async function generateTests(code: string, filePath: string): Promise<string> {
  const message = await client.messages.create({
    model: 'gpt-4o',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: `Generate comprehensive unit tests for this code in ${filePath}. Use Vitest syntax and include edge cases.\n\nCode:\n${code}\n\nReturn ONLY the test file content, ready to use.`,
      },
    ],
  })

  const textContent = message.content.find((c) => c.type === 'text')
  if (!textContent || textContent.type !== 'text') {
    throw new Error('No text response from OpenAI')
  }

  return textContent.text
}

export async function createCommitMessage(changes: string[]): Promise<string> {
  const message = await client.messages.create({
    model: 'gpt-4o',
    max_tokens: 200,
    messages: [
      {
        role: 'user',
        content: `Create a concise, professional git commit message (one line) for these changes:\n${changes.join('\n')}\n\nReturn ONLY the commit message, no quotes or formatting.`,
      },
    ],
  })

  const textContent = message.content.find((c) => c.type === 'text')
  if (!textContent || textContent.type !== 'text') {
    throw new Error('No text response from OpenAI')
  }

  return textContent.text.trim()
}
