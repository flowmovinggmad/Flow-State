# Free Hosting Guide for Flow State

This guide will help you deploy your app completely free using one of these platforms:

## 🚀 Option 1: Vercel (Recommended - Easiest & Fastest)

### Steps:

1. **Push your code to GitHub** (if not already):
   ```bash
   git remote -v  # Check if remote exists
   # If no remote, add one:
   # git remote add origin https://github.com/YOUR_USERNAME/flow-state.git
   # git push -u origin master
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with your GitHub account (free)
   - Click **"Add New Project"**
   - Import your GitHub repository (`flow-state`)
   - Vercel will auto-detect your Vite settings from `vercel.json`
   - **Environment Variables** (optional - for Gemini API):
     - Click "Environment Variables"
     - Add: `GEMINI_API_KEY` = `your-api-key-here`
   - Click **"Deploy"**
   - Your site will be live in ~30 seconds! 🎉

3. **Get your URL:**
   - After deployment, you'll get a URL like: `flow-state.vercel.app`
   - You can add a custom domain for free later

### Benefits:
- ✅ Completely free
- ✅ Automatic deployments on every git push
- ✅ Free SSL certificate
- ✅ Global CDN (fast worldwide)
- ✅ Custom domains
- ✅ Preview deployments for pull requests

---

## 🌐 Option 2: Netlify (Also Great)

### Steps:

1. **Push your code to GitHub** (same as above)

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login with GitHub
   - Click **"Add new site"** → **"Import an existing project"**
   - Select your GitHub repository
   - Build settings are auto-detected from `netlify.toml`:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - **Environment Variables** (optional):
     - Click "Site settings" → "Environment variables"
     - Add: `GEMINI_API_KEY` = `your-api-key-here`
   - Click **"Deploy site"**
   - Your site will be live! 🚀

3. **Get your URL:**
   - You'll get a URL like: `flow-state-xyz.netlify.app`
   - Free custom domains available

### Benefits:
- ✅ Completely free
- ✅ Automatic deployments
- ✅ Free SSL
- ✅ Form handling (if needed later)
- ✅ Split testing

---

## ⚡ Option 3: Cloudflare Pages (Fast & Free)

### Steps:

1. **Push your code to GitHub**

2. **Deploy to Cloudflare Pages:**
   - Go to [pages.cloudflare.com](https://pages.cloudflare.com)
   - Sign up/login (free account)
   - Click **"Create a project"** → **"Connect to Git"**
   - Select GitHub and authorize
   - Select your repository
   - Build settings:
     - Framework preset: **Vite**
     - Build command: `npm run build`
     - Build output directory: `dist`
   - **Environment Variables** (optional):
     - Add: `GEMINI_API_KEY` = `your-api-key-here`
   - Click **"Save and Deploy"**

### Benefits:
- ✅ Completely free
- ✅ Very fast (Cloudflare's global network)
- ✅ Automatic deployments
- ✅ Free SSL
- ✅ Unlimited bandwidth

---

## 📝 Quick Start (Choose One)

### For Vercel (Fastest setup):
```bash
# 1. Make sure code is on GitHub
git push origin master

# 2. Go to vercel.com and import your repo
# 3. Click Deploy - done!
```

### For Netlify:
```bash
# 1. Push to GitHub
git push origin master

# 2. Go to netlify.com and import your repo
# 3. Click Deploy - done!
```

---

## 🔑 Setting Up Environment Variables

If you want to use the Gemini API:

1. **Get your API key** from [Google AI Studio](https://aistudio.google.com/apikey)

2. **Add to your hosting platform:**
   - **Vercel**: Project Settings → Environment Variables
   - **Netlify**: Site Settings → Environment Variables
   - **Cloudflare**: Pages → Settings → Environment Variables

3. **Variable name:** `GEMINI_API_KEY`
4. **Value:** Your API key

**Note:** The app works fine without the API key - it uses fallback messages.

---

## 🎯 Which Should You Choose?

- **Vercel**: Best for React/Vite apps, easiest setup
- **Netlify**: Great alternative, similar features
- **Cloudflare Pages**: Fastest global performance

All three are completely free and excellent choices!

---

## 🔄 Automatic Deployments

Once set up, every time you push to GitHub:
- Your site will automatically rebuild and deploy
- You'll get a new deployment URL
- Production site updates automatically

---

## 🌍 Custom Domain (Free)

All platforms allow you to add a custom domain for free:
- **Vercel**: Project Settings → Domains
- **Netlify**: Site Settings → Domain Management
- **Cloudflare**: Pages → Custom Domains

Just add your domain and follow the DNS instructions!

