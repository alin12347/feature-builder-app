# 🚀 Feature Builder

AI-powered feature proposal and implementation tool for your codebase. Uses your OpenAI and Gemini subscriptions to analyze your project, propose features, and generate implementation plans.

## Features

✅ **Codebase Analysis** — Analyzes your project structure and detects frameworks, patterns, and components
✅ **Feature Proposal** — AI generates detailed implementation plans
✅ **Code Generation** — OpenAI generates production-ready code
✅ **Smart Diffs** — Preview changes before applying them
✅ **Auto-Commit** — Create git commits with AI-generated messages
✅ **Feature History** — Track all proposed and completed features

## Quick Start

### 1. Setup

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Add your API keys
# OPENAI_API_KEY=sk_...
# GEMINI_API_KEY=...
```

### 2. Get API Keys

**OpenAI:**
1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Copy to `.env` as `OPENAI_API_KEY`

**Gemini:**
1. Go to https://makersuite.google.com/app/apikey
2. Create a new API key
3. Copy to `.env` as `GEMINI_API_KEY`

### 3. Run

```bash
npm run dev
```

Open http://localhost:3000 and start proposing features!

## Workflow

### Step 1: Propose Feature
- Enter feature title and description
- Provide path to your codebase (e.g., `C:/Users/you/Desktop/rooted-motiom-main`)

### Step 2: AI Analysis
- Gemini analyzes your codebase structure
- Detects frameworks, patterns, and affected components
- Generates detailed implementation plan

### Step 3: Review Proposal
- Review the proposed changes
- See affected files and complexity estimate
- Approve or go back to refine

### Step 4: Apply Changes
- OpenAI generates production-ready code
- Files are created/modified in your repo
- Auto-commit with AI-generated message

### Step 5: Done!
- Feature is implemented and committed
- View history of all completed features

## Architecture

```
feature-builder/
├── app/
│   ├── api/
│   │   ├── analyze/        # Codebase analysis endpoint
│   │   └── apply-changes/  # Code generation & application
│   ├── page.tsx            # Main UI
│   └── layout.tsx
├── components/
│   ├── FeatureForm.tsx     # Feature input
│   ├── ProposalView.tsx    # Proposal display
│   └── HistoryPanel.tsx    # Feature history
├── lib/
│   ├── gemini.ts           # Gemini integration
│   ├── openai.ts           # OpenAI integration
│   ├── git.ts              # File operations
│   └── types.ts            # TypeScript types
```

## How It Works

### Codebase Analysis (Gemini)
1. Reads your project file structure
2. Identifies frameworks (Next.js, React, etc.)
3. Detects patterns (components, hooks, etc.)
4. Maps component dependencies

### Implementation Planning (Gemini)
1. Analyzes the feature request
2. Considers existing codebase patterns
3. Generates step-by-step implementation plan
4. Identifies affected files

### Code Generation (OpenAI)
1. Reads original file contents
2. Generates modifications using GPT-4
3. Maintains your code style and patterns
4. Includes proper TypeScript types

## Cost Estimate

For a typical feature:
- **Codebase Analysis:** ~0.01-0.05 USD (Gemini)
- **Implementation Planning:** ~0.02-0.10 USD (Gemini)
- **Code Generation:** ~0.05-0.30 USD (OpenAI)
- **Total per feature:** ~$0.10-0.50 USD

## Environment Variables

```env
# Required
OPENAI_API_KEY=sk_...              # Your OpenAI API key
GEMINI_API_KEY=...                 # Your Gemini API key

# Optional
DEBUG=true                          # Enable debug logging
```

## Limitations

- **Local codebase access only** — works with local git repos
- **TypeScript/React focused** — best for modern JS projects
- **No destructive operations** — requires human approval before changes
- **Code review recommended** — AI-generated code should be reviewed

## Next Steps

1. Deploy to Vercel: `vercel deploy`
2. Create CI/CD integration
3. Add support for private GitHub repos
4. Implement automated test generation
5. Add feature rollback capability

## License

MIT

## Support

For issues or questions:
- Check the logs in your terminal
- Review generated code before applying
- Test thoroughly before merging to main

---

Built with ❤️ using Next.js, OpenAI, and Gemini
