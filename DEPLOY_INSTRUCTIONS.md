# 🍌 NanoBanana Deployment - Do This Now

I've opened two browser tabs for you:

1. **Google Cloud Authentication** - Complete the sign-in
2. **Google AI API Key** - Get your Gemini API key

## Quick Deployment (2 Steps)

### Step 1: Authenticate with Google Cloud

In your terminal, run:
```bash
gcloud auth login
```

Complete the authentication in your browser when prompted.

### Step 2: Deploy NanoBanana

From this directory, run:
```bash
cd /Users/jamesbrady/Downloads/nanobanana-api
./quick-deploy.sh
```

The script will:
1. ✅ Verify you're authenticated
2. 🔑 Ask for your Google AI API key (paste it when prompted)
3. 🔒 Store the key securely in Secret Manager
4. 🐳 Build the Docker container
5. ☁️ Deploy to Cloud Run
6. 🧪 Test the deployment

## What Happens After

Once deployed:
- Your NanoBanana API will be live at: `https://nanobanana-api-854373302293.us-central1.run.app`
- The brain visualization app will automatically use it
- No more CORS errors
- Gemini Flash (Nano Banana) will generate brain images

## If You Need Help

The deployment script is interactive and will guide you through each step.

If something fails, run:
```bash
gcloud auth list  # Check authentication
docker --version   # Check Docker is running
```

## Ready?

Just run:
```bash
gcloud auth login
./quick-deploy.sh
```
