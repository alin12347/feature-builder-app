# 🚀 Feature Builder — Setup Checklist

Complete this checklist to get Feature Builder running.

## ✅ Pre-Setup (5 min)

- [ ] You have your OpenAI API key (https://platform.openai.com/api-keys)
- [ ] You have your Gemini API key (https://makersuite.google.com/app/apikey)
- [ ] You have Node.js 18+ installed (`node --version`)
- [ ] You have git installed (`git --version`)

## ✅ Installation (2 min)

```bash
cd C:\Users\bujor\Desktop\copy\feature-builder
npm install
```

Wait for dependencies to install (~30-60 seconds).

- [ ] Installation completed without errors
- [ ] `node_modules` folder created
- [ ] `package-lock.json` file updated

## ✅ Configuration (2 min)

```bash
# Create .env file
cp .env.example .env

# Edit .env with your keys (use Notepad or VS Code)
notepad .env
```

Add these lines to `.env`:
```
OPENAI_API_KEY=sk_YOUR_KEY_HERE
GEMINI_API_KEY=YOUR_GEMINI_KEY_HERE
```

- [ ] `.env` file created in project root
- [ ] `OPENAI_API_KEY` is set (starts with `sk_`)
- [ ] `GEMINI_API_KEY` is set
- [ ] File saved (not .env.txt)

## ✅ Test Run (1 min)

```bash
npm run dev
```

You should see:
```
➜ Local:   http://localhost:3000
```

- [ ] Dev server started
- [ ] No errors in console
- [ ] Can open http://localhost:3000

## ✅ Browser Test (1 min)

1. Open http://localhost:3000
2. You should see:
   - "🚀 Feature Builder" heading
   - Feature input form
   - "Propose Feature" button

- [ ] Page loaded
- [ ] Form is visible
- [ ] All text renders correctly

## ✅ Ready! (0 min)

You're all set! Now:

1. **Stop dev server** (Ctrl+C)
2. **Follow QUICKSTART.md** to propose your first feature
3. **Or run** `npm run dev` again to start

## Troubleshooting

### Node not found
```bash
# Install Node.js from https://nodejs.org/
# Then restart terminal
```

### npm install fails
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules
rm -rf node_modules package-lock.json

# Try again
npm install
```

### Port 3000 in use
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### .env not being read
- Make sure file is named `.env` (not `.env.txt`)
- Make sure it's in project root (not in a subfolder)
- Restart dev server after editing .env

### API key errors
- Copy your key **exactly** from the websites
- Don't include quotes or extra spaces
- Check spelling of variable names (`OPENAI_API_KEY`, not `OPENAI_KEY`)

## Next Steps

✅ **Checklist complete?**

Then read:
1. **QUICKSTART.md** — Propose your first feature (5 min)
2. **README.md** — Full documentation
3. **DEPLOYMENT.md** — Deploy to production

---

**Stuck?** Check the logs in your terminal for error messages.
All API calls are logged with timing info.

Good luck! 🚀
