# Deploy to Vercel

Build and deploy the Treasure Game to Vercel production with progress checklist.

## Deployment Steps

```bash
#!/bin/bash
set -e

echo "📦 Treasure Game Vercel Deployment"
echo "==================================="
echo ""

# Step 1: Clean and install dependencies
echo "⏳ [1/4] Installing dependencies..."
npm install > /dev/null 2>&1
echo "✅ [1/4] Dependencies installed"
echo ""

# Step 2: Build production bundle
echo "⏳ [2/4] Building production bundle..."
npm run build > /dev/null 2>&1
echo "✅ [2/4] Production build complete"
echo ""

# Step 3: Deploy to Vercel
echo "⏳ [3/4] Deploying to Vercel..."
DEPLOYMENT_OUTPUT=$(vercel --prod --yes 2>&1)
echo "✅ [3/4] Deployment initiated"
echo ""

# Step 4: Extract and display URL
echo "⏳ [4/4] Retrieving deployment URL..."
DEPLOY_URL=$(echo "$DEPLOYMENT_OUTPUT" | grep -oP '(?<=Production: )https://[^\s]+' | head -1)
if [ -z "$DEPLOY_URL" ]; then
  DEPLOY_URL=$(echo "$DEPLOYMENT_OUTPUT" | grep -oP 'https://[^\s]+-[a-z0-9]{10,}-[a-z0-9-]+\.vercel\.app' | head -1)
fi
echo "✅ [4/4] Deployment complete"
echo ""

echo "==================================="
echo "✨ Deployment Successful!"
echo "==================================="
echo ""
echo "🔗 Live URL for sanity check:"
echo "$DEPLOY_URL"
echo ""
```

Run this command from the project root to build and deploy with a clear progress checklist. The deployment URL will be displayed at the end for verification.
