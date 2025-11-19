#!/bin/bash

# Flow State - Quick Deployment Helper
# This script helps you prepare for deployment

echo "🚀 Flow State Deployment Helper"
echo "================================"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git not initialized. Initializing..."
    git init
fi

# Check if remote exists
REMOTE=$(git remote -v | grep -c "origin")
if [ "$REMOTE" -eq 0 ]; then
    echo "⚠️  No GitHub remote found."
    echo ""
    echo "To deploy, you need to:"
    echo "1. Create a repository on GitHub"
    echo "2. Run: git remote add origin https://github.com/YOUR_USERNAME/flow-state.git"
    echo "3. Run: git push -u origin master"
    echo ""
else
    echo "✅ Git remote found"
    git remote -v
    echo ""
fi

# Check if build works
echo "🔨 Testing build..."
if npm run build > /dev/null 2>&1; then
    echo "✅ Build successful!"
    echo ""
    echo "📦 Your app is ready to deploy!"
    echo ""
    echo "Next steps:"
    echo "1. Push to GitHub: git push origin master"
    echo "2. Go to one of these platforms:"
    echo "   - Vercel: https://vercel.com (Recommended)"
    echo "   - Netlify: https://netlify.com"
    echo "   - Cloudflare Pages: https://pages.cloudflare.com"
    echo "3. Import your GitHub repo"
    echo "4. Click Deploy!"
    echo ""
    echo "📖 See DEPLOYMENT.md for detailed instructions"
else
    echo "❌ Build failed. Please fix errors first."
    exit 1
fi

