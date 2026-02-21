# Quick Start Guide

Get Feature Builder running in 5 minutes.

## Step 1: Install Dependencies

```bash
cd feature-builder
npm install
```

This installs:
- Next.js 14 (React framework)
- OpenAI SDK (for code generation)
- Google Generative AI SDK (for codebase analysis)
- Tailwind CSS (for styling)
- Sonner (for notifications)

## Step 2: Get Your API Keys

### OpenAI Key
1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Copy the key (starts with `sk_`)
4. Keep it safe — don't share it!

### Gemini Key
1. Go to https://makersuite.google.com/app/apikey
2. Click "Create new API key"
3. Copy the key
4. Keep it safe!

## Step 3: Create .env File

```bash
# Copy the example
cp .env.example .env

# Edit .env and add your keys
# Windows: notepad .env
# Mac/Linux: nano .env
```

Your `.env` should look like:
```
OPENAI_API_KEY=sk_...YOUR_KEY_HERE...
GEMINI_API_KEY=AIza...YOUR_KEY_HERE...
DEBUG=true
```

## Step 4: Start the App

```bash
npm run dev
```

You'll see:
```
➜  Local:   http://localhost:3000
```

## Step 5: Propose Your First Feature

1. Open http://localhost:3000
2. Fill in:
   - **Feature Title:** "Dark mode toggle"
   - **Description:** "Add a button to toggle dark/light mode throughout the app"
   - **Codebase Path:** `C:/Users/bujor/Desktop/copy/rooted-motiom-main`
3. Click "Propose Feature"
4. Wait for analysis (30-60 seconds)
5. Review the proposal
6. Click "Apply Changes" to implement

## What Happens Next?

### Analysis Phase (30-60s)
- App reads your codebase structure
- Gemini analyzes your code to understand:
  - What frameworks you use (Next.js, React, etc.)
  - Your code patterns and conventions
  - Component structure
  - Styling approach (Tailwind, CSS modules, etc.)

### Proposal Phase (10-20s)
- Gemini generates a detailed implementation plan
- Shows:
  - Files that need to be created/modified
  - Implementation steps
  - Estimated complexity (Simple/Moderate/Complex)
  - Affected components

### Implementation Phase (30-60s)
- OpenAI generates production-ready code
- Code respects your existing patterns:
  - Uses your same component structure
  - Follows your TypeScript conventions
  - Matches your Tailwind classes
  - Integrates with your existing code

### Commit Phase
- OpenAI generates a meaningful commit message
- Feature is marked as complete
- Added to Feature History

## Common Issues

### "Codebase path is required"
- Make sure to enter the full path: `C:/Users/bujor/Desktop/copy/rooted-motiom-main`
- Not just `rooted-motiom-main`

### "No API key provided"
- Check `.env` file exists
- Check API keys are pasted correctly
- Make sure no extra spaces or quotes

### "Error 500: Analysis failed"
- Check your API key quota isn't exceeded
- Try with a smaller codebase path
- Check internet connection

### Slow Analysis
- Large codebases (10k+ files) take longer
- Normal: 30-90 seconds per feature
- Patience is your friend!

## Tips & Tricks

### 1. Test with Small Features First
```
Feature: Add loading spinner to button
- Smaller scope = faster analysis
- Easier to review changes
- Good for testing your setup
```

### 2. Be Specific in Description
Instead of:
```
"Add user authentication"
```

Try:
```
"Add email/password login form to /login page,
integrate with Supabase auth, add error handling
for invalid credentials, and redirect to dashboard
on success"
```

### 3. Use Absolute Paths
```
✓ C:/Users/bujor/Desktop/copy/rooted-motiom-main
✗ rooted-motiom-main
✗ ~/rooted-motiom-main
```

### 4. Monitor Your API Usage
- OpenAI: https://platform.openai.com/account/billing/overview
- Gemini: https://console.cloud.google.com/billing

### 5. Cost Per Feature
Typical feature costs:
- Simple (button, field): $0.10-0.20
- Moderate (form, modal): $0.30-0.50
- Complex (new page, api): $1.00-2.00

## Next Steps

1. **Propose 2-3 features** to understand the workflow
2. **Review generated code** before applying
3. **Test the implementation** in your app
4. **Deploy to Vercel** (see DEPLOYMENT.md)
5. **Integrate with CI/CD** for automated feature building

## Get Help

### Check Logs
```bash
# Terminal shows detailed logs
npm run dev
```

### Debug Mode
```env
DEBUG=true
```

### Review Generated Code
Always check the generated code before applying:
1. Read the implementation plan
2. Click files to see what will change
3. Ask questions before approving

## Common First Features

Great starting features to build:
1. **Toggle Dark Mode** — Small, clear scope
2. **Add Settings Page** — Moderate complexity
3. **Create Modal Component** — Good for learning
4. **Add Loading States** — Practical feature
5. **Build Search Bar** — Real-world example

---

Ready? Go to http://localhost:3000 and propose your first feature! 🚀
