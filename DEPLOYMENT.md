# Deployment Guide

## Deploy to Vercel

Feature Builder can be deployed to Vercel for free.

### Option 1: GitHub Integration (Recommended)

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourname/feature-builder.git
git push -u origin main
```

2. Go to https://vercel.com/new
3. Import your GitHub repository
4. Add environment variables:
   - `OPENAI_API_KEY` — Your OpenAI API key
   - `GEMINI_API_KEY` — Your Gemini API key
5. Click "Deploy"

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables during deployment
# Or update them: vercel env add
```

### Option 3: Docker Deployment

```bash
# Build Docker image
docker build -t feature-builder .

# Run locally
docker run -p 3000:3000 \
  -e OPENAI_API_KEY=sk_... \
  -e GEMINI_API_KEY=... \
  feature-builder
```

## Environment Variables

Set these in your Vercel project settings:

| Variable | Value | Source |
|----------|-------|--------|
| `OPENAI_API_KEY` | Your API key | https://platform.openai.com/api-keys |
| `GEMINI_API_KEY` | Your API key | https://makersuite.google.com/app/apikey |

## Custom Domain

1. In Vercel dashboard: Settings → Domains
2. Add your custom domain
3. Follow DNS instructions

## Performance

- **Deployment time:** ~2-3 minutes
- **Bundle size:** ~450KB (Next.js optimized)
- **Cold start:** ~1-2 seconds
- **Runtime:** Node.js 20

## Monitoring

View logs in Vercel dashboard:
1. Go to your Vercel project
2. Click "Deployments"
3. View logs for any failed requests

## Cost

- **Vercel:** Free tier includes 100GB bandwidth/month
- **OpenAI/Gemini:** Billed separately based on API usage

## Troubleshooting

### API Keys Not Found
- Ensure environment variables are set in Vercel dashboard
- Redeploy after adding variables

### Feature Analysis Slow
- Check OpenAI/Gemini API status
- Large codebases may take 30-60 seconds

### File Access Errors
- Local file access only works with absolute paths
- Deployed version cannot access your machine's filesystem
- Consider using GitHub API for remote repo access

## Next Steps

1. Monitor API usage in OpenAI and Google Cloud dashboards
2. Set up billing alerts
3. Configure custom domain
4. Add CI/CD for automatic updates
