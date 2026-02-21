# Feature Builder — Project Structure

## Directory Overview

```
feature-builder/
├── app/                          # Next.js app directory
│   ├── api/                      # API Routes
│   │   ├── analyze/              # POST /api/analyze
│   │   │   └── route.ts          # Codebase analysis endpoint
│   │   └── apply-changes/        # POST /api/apply-changes
│   │       └── route.ts          # Code generation & application
│   │
│   ├── layout.tsx                # Root layout (metadata, providers)
│   ├── page.tsx                  # Home page (main UI)
│   ├── globals.css               # Global styles + Tailwind
│   └── favicon.ico               # App icon
│
├── components/                   # React Components
│   ├── FeatureForm.tsx           # Feature input form
│   ├── ProposalView.tsx          # Proposal display & review
│   └── HistoryPanel.tsx          # Feature history sidebar
│
├── lib/                          # Utilities & integrations
│   ├── types.ts                  # TypeScript type definitions
│   ├── gemini.ts                 # Gemini API integration
│   │   ├── analyzeCodebase()     # Analyze codebase structure
│   │   ├── generateImplementationPlan()
│   │   └── reviewCode()
│   │
│   ├── openai.ts                 # OpenAI API integration
│   │   ├── generateCode()        # Generate production code
│   │   ├── generateTests()       # Generate unit tests
│   │   └── createCommitMessage() # AI commit messages
│   │
│   └── git.ts                    # File operations
│       ├── readDirRecursive()    # Scan codebase
│       ├── getCodebaseStructure()
│       ├── getFileContent()      # Read files
│       └── writeFileContent()    # Write files
│
├── public/                       # Static assets
│   └── (favicon, etc)
│
├── .env.example                  # Environment variable template
├── .env                          # Your actual keys (gitignored)
├── .gitignore                    # Git ignore rules
├── .eslintrc.json                # ESLint config
├── tsconfig.json                 # TypeScript config
├── next.config.js                # Next.js config
├── tailwind.config.js            # Tailwind CSS config
├── postcss.config.js             # PostCSS config
├── package.json                  # Dependencies & scripts
├── package-lock.json             # Dependency lock file
│
├── README.md                     # Main documentation
├── QUICKSTART.md                 # 5-minute setup guide ⭐
├── DEPLOYMENT.md                 # Deployment instructions
├── PROJECT_STRUCTURE.md          # This file
└── next-env.d.ts                 # Next.js TypeScript definitions
```

## Data Flow

### Feature Proposal Workflow

```
User Input (FeatureForm)
    ↓
POST /api/analyze
    ├→ Read codebase structure (lib/git.ts)
    ├→ Analyze with Gemini (lib/gemini.ts)
    ├→ Generate implementation plan
    └→ Return Proposal JSON
    ↓
ProposalView (Display)
    ├→ Show analysis results
    ├→ Show affected files
    └→ Show implementation plan
    ↓
User Approves
    ↓
POST /api/apply-changes
    ├→ For each affected file:
    │   ├→ Read original content
    │   ├→ Call OpenAI to generate code
    │   └→ Write to filesystem
    ├→ Generate commit message
    └→ Return success confirmation
    ↓
Update Feature Status
    ├→ Mark as "complete"
    ├→ Add to feature history
    └→ Show success screen
```

## Key Types

See `lib/types.ts`:

```typescript
interface Feature {
  id: string                          // Unique ID
  title: string                       // Feature name
  description: string                 // What to build
  status: 'draft' | 'analyzed' | 'planned' | 'building' | 'complete' | 'failed'
  codebasePath: string                // Path to project
  createdAt: string                   // ISO timestamp
  updatedAt: string
}

interface Proposal {
  featureId: string
  analysis: Analysis                  // Gemini analysis results
  implementation: string              // Implementation plan text
  affectedFiles: FileChange[]         // Files to create/modify
  estimatedComplexity: 'simple' | 'moderate' | 'complex'
}

interface Analysis {
  codebaseStructure: string           // Project structure summary
  keyFiles: string[]                  // Important files
  patterns: string[]                  // Detected code patterns
  frameworks: string[]                // React, Next.js, Tailwind, etc.
  affectedComponents: string[]        // Components that will be affected
}
```

## API Endpoints

### POST /api/analyze
Analyzes codebase and generates proposal.

**Request:**
```json
{
  "featureId": "1234567890",
  "title": "Dark mode toggle",
  "description": "Add dark/light mode switch to navbar",
  "codebasePath": "C:/Users/bujor/Desktop/copy/rooted-motiom-main"
}
```

**Response:**
```json
{
  "featureId": "1234567890",
  "analysis": {
    "codebaseStructure": "...",
    "keyFiles": ["app/page.tsx", "components/navbar.tsx"],
    "patterns": ["React hooks", "Tailwind CSS", "Next.js 14"],
    "frameworks": ["Next.js", "React", "Tailwind"],
    "affectedComponents": ["Navbar", "Layout"]
  },
  "implementation": "Step 1: Add theme context...",
  "affectedFiles": [
    {
      "path": "lib/theme.ts",
      "type": "new",
      "description": "Theme context and utilities"
    }
  ],
  "estimatedComplexity": "moderate"
}
```

### POST /api/apply-changes
Generates and applies code changes.

**Request:**
```json
{
  "featureId": "1234567890",
  "proposal": { /* Proposal object */ },
  "codebasePath": "C:/Users/bujor/Desktop/copy/rooted-motiom-main"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Feature applied successfully",
  "changes": [
    "Create: lib/theme.ts",
    "Modify: components/navbar.tsx"
  ],
  "commitMessage": "feat: add dark mode toggle to navbar",
  "filesApplied": 2
}
```

## Component Props

### FeatureForm
```typescript
interface FeatureFormProps {
  onSubmit: (title: string, description: string, codebasePath: string) => Promise<void>
  loading: boolean
}
```

### ProposalView
```typescript
interface ProposalViewProps {
  feature: Feature
  proposal: Proposal
  loading: boolean
  onApply: () => Promise<void>
  onBack: () => void
}
```

### HistoryPanel
```typescript
interface HistoryPanelProps {
  features: Feature[]
  onSelectFeature: (feature: Feature) => void
}
```

## Environment Variables

```bash
OPENAI_API_KEY=sk_...              # OpenAI API key (code generation)
GEMINI_API_KEY=...                 # Gemini API key (codebase analysis)
DEBUG=true                          # Optional: enable debug logging
```

## Dependencies

| Package | Purpose |
|---------|---------|
| `next` | React framework |
| `react` | UI library |
| `openai` | OpenAI API client |
| `@google/generative-ai` | Gemini API client |
| `tailwindcss` | CSS utility framework |
| `lucide-react` | Icons |
| `sonner` | Toast notifications |
| `simple-git` | Git operations |
| `diff` | Generate diffs |

## Build & Deploy

```bash
# Development
npm run dev                 # Start dev server (localhost:3000)

# Production
npm run build               # Build for production
npm run start               # Start production server
npm run lint                # Run ESLint

# Deployment
vercel deploy               # Deploy to Vercel
```

## Performance Characteristics

| Operation | Time | Cost |
|-----------|------|------|
| Codebase analysis | 30-60s | $0.01-0.05 |
| Implementation plan | 10-20s | $0.02-0.10 |
| Code generation (per file) | 10-30s | $0.05-0.20 |
| **Total per feature** | **60-120s** | **$0.10-0.50** |

## Common Use Cases

### 1. Add a New Component
```
Feature: Create SearchBar component
Description: Add reusable search input with debounce
```
**Time:** ~5 minutes | **Cost:** $0.15-0.25

### 2. Implement a Page
```
Feature: Create admin analytics dashboard
Description: New page at /admin/analytics with charts
```
**Time:** ~10 minutes | **Cost:** $0.50-1.00

### 3. Add API Route
```
Feature: Create /api/search endpoint
Description: Elasticsearch integration for customer search
```
**Time:** ~8 minutes | **Cost:** $0.30-0.50

### 4. Implement Feature
```
Feature: Dark mode toggle
Description: Add theme switching with localStorage
```
**Time:** ~7 minutes | **Cost:** $0.20-0.30

## Troubleshooting Guide

### Analysis Fails (Error 500)
- Check API keys in `.env`
- Verify codebase path is absolute
- Try smaller codebase subset
- Check API quota

### Generated Code Doesn't Compile
- Review code before applying
- Manual fixes may be needed
- Consider feature scope (keep features focused)

### Slow Analysis
- Large codebases (10k+ files) are slower
- 30-90 seconds is normal
- Limit codebase size if possible

### API Key Issues
- OpenAI: https://platform.openai.com/account/api-keys
- Gemini: https://makersuite.google.com/app/apikey
- Don't commit keys to git (use .env)

## Next Steps

1. Follow QUICKSTART.md to set up
2. Propose your first feature
3. Review generated code
4. Deploy to Vercel (DEPLOYMENT.md)
5. Integrate with your workflow

---

For more info, see:
- **QUICKSTART.md** — 5-minute setup
- **README.md** — Full documentation
- **DEPLOYMENT.md** — Deploy to production
