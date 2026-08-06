# Workspace Rules & Deployment Constraints

## Deployment Rule
This repository (`ekam-website-intial`) is deployed to **AWS Amplify** connected to domain **`https://ekamorganic.store`**.

- **App ID:** `d16zpbbtpkc62f`
- **Region:** `ap-south-1`
- **Branch:** `main`

Whenever the user asks to deploy, update, or push changes to production, execute `./deploy.sh` or run the build & upload workflow specified in `DEPLOYMENT.md`.
Do not change the domain configuration or cloud provider unless explicitly requested by the user.
