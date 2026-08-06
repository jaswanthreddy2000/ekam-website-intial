#!/bin/bash
set -e

echo "🔨 Building production bundle with Vite..."
npm run build

echo "📦 Packaging distribution assets..."
cd dist && zip -q -r ../dist-flat.zip . && cd ..

echo "🚀 Creating AWS Amplify deployment..."
DEPLOY_RESPONSE=$(aws amplify create-deployment --app-id d16zpbbtpkc62f --branch-name main --region ap-south-1)

JOB_ID=$(echo "$DEPLOY_RESPONSE" | node -e "const fs = require('fs'); const data = JSON.parse(fs.readFileSync(0, 'utf-8')); console.log(data.jobId);")
ZIP_URL=$(echo "$DEPLOY_RESPONSE" | node -e "const fs = require('fs'); const data = JSON.parse(fs.readFileSync(0, 'utf-8')); console.log(data.zipUploadUrl);")

echo "📤 Uploading package to AWS..."
curl -s -T dist-flat.zip "$ZIP_URL" -H "Content-Type: application/zip"

echo "⚡ Starting AWS Amplify deployment job #$JOB_ID..."
aws amplify start-deployment --app-id d16zpbbtpkc62f --branch-name main --job-id "$JOB_ID" --region ap-south-1 > /dev/null

rm -f dist-flat.zip

echo "✅ Deployment submitted! Your site updates will be live in 15 seconds at:"
echo "👉 https://ekamorganic.store"
