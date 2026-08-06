# Deployment Guide & Architecture — `ekamorganic.store`

This document details the exact AWS infrastructure and automated deployment process for **Ekam Organic Store**.

---

## 📌 Architecture Overview

- **Hosting Platform:** AWS Amplify (Web Hosting)
- **App ID:** `d16zpbbtpkc62f`
- **Region:** `ap-south-1` (Mumbai)
- **Branch:** `main`
- **Primary Domain:** `https://ekamorganic.store` (HTTPS with SSL Certificate)
- **Secondary Domain:** `https://www.ekamorganic.store`
- **Route 53 Hosted Zone ID:** `Z03499372A4YDL0LBZBZ1`
- **Amplify CDN Target:** `d23jwvsiekahb1.cloudfront.net`

---

## 🚀 How to Deploy Updates (Single Command / Script)

Whenever you make code, design, or layout changes to the website in this repository:

### 1. One-Step Deploy Script

Run the automated deploy script:
```bash
./deploy.sh
```

### 2. Manual Commands (Step-by-Step)

If you prefer to run commands manually:

```bash
# 1. Build the production assets with Vite
npm run build

# 2. Create a flat zip of the dist folder
cd dist && zip -r ../dist-flat.zip . && cd ..

# 3. Create a new deployment job in AWS Amplify
DEPLOY_JSON=$(aws amplify create-deployment --app-id d16zpbbtpkc62f --branch-name main --region ap-south-1)
JOB_ID=$(echo $DEPLOY_JSON | grep -o '"jobId": "[^"]*' | cut -d'"' -f4)
ZIP_URL=$(echo $DEPLOY_JSON | grep -o '"zipUploadUrl": "[^"]*' | cut -d'"' -f4)

# 4. Upload the built assets zip
curl -T dist-flat.zip "$ZIP_URL" -H "Content-Type: application/zip"

# 5. Start the deployment job
aws amplify start-deployment --app-id d16zpbbtpkc62f --branch-name main --job-id $JOB_ID --region ap-south-1

# 6. Verify job status
aws amplify get-job --app-id d16zpbbtpkc62f --branch-name main --job-id $JOB_ID --region ap-south-1 --query 'job.summary.status' --output text
```

---

## 🛠️ Infrastructure Configuration Details

- **Nameservers (GoDaddy → Route 53):**
  - `ns-1441.awsdns-52.org`
  - `ns-362.awsdns-45.com`
  - `ns-1764.awsdns-28.co.uk`
  - `ns-516.awsdns-00.net`

- **Route 53 DNS Records:**
  - `ekamorganic.store.` (A Alias → `d23jwvsiekahb1.cloudfront.net`)
  - `www.ekamorganic.store.` (CNAME → `d23jwvsiekahb1.cloudfront.net`)
  - `_72cad6c8f730fe3665ed3c0296cc254b.ekamorganic.store.` (CNAME → ACM SSL Validation)

---

## 🔗 Live URLs

- **Custom Domain:** [https://ekamorganic.store](https://ekamorganic.store)
- **Amplify App URL:** [https://main.d16zpbbtpkc62f.amplifyapp.com](https://main.d16zpbbtpkc62f.amplifyapp.com)
