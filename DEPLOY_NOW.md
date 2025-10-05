# Quick Deployment Guide

## What's Happening

Your NanoBanana API is currently running a placeholder "Hello World" container on Cloud Run. This is why you're getting CORS errors - the actual API with proper CORS headers hasn't been deployed yet.

I've created a complete, production-ready API service that will fix the CORS issue and enable image generation.

## What You Need

1. **Google AI API Key** - You need to store this in GCP Secret Manager first

## Step-by-Step Deployment

### 1. Add Google AI API Key to Secret Manager

Run this command (replace with your actual Google AI API key):

```bash
echo -n "your-actual-google-api-key" | gcloud secrets create GOOGLE_API_KEY \
  --data-file=- \
  --project=nanobanana-474220 \
  --replication-policy="automatic"
```

**Don't have a Google AI key?** Get one at: https://makersuite.google.com/app/apikey

### 2. Verify Secret Was Created

```bash
gcloud secrets describe GOOGLE_API_KEY --project=nanobanana-474220
```

### 3. Give Cloud Run Access to the Secret

```bash
gcloud secrets add-iam-policy-binding GOOGLE_API_KEY \
  --member="serviceAccount:nanobanana-sa@nanobanana-474220.iam.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor" \
  --project=nanobanana-474220
```

### 4. Deploy the API

From the nanobanana-api directory:

```bash
cd /Users/jamesbrady/Downloads/nanobanana-api
./deploy.sh
```

This will:
- Build the Docker container with CORS enabled
- Push it to your Artifact Registry
- Deploy to Cloud Run replacing the placeholder
- Configure it to use your Google AI API key from Secret Manager
- Enable Gemini Flash (Nano Banana) for image generation

### 5. Test the Deployment

After deployment completes, test the health endpoint:

```bash
curl https://nanobanana-api-854373302293.us-central1.run.app/
```

You should see:
```json
{
  "service": "NanoBanana API",
  "model": "gemini-2.5-flash-image-preview",
  "nickname": "Nano Banana",
  "version": "1.0.0",
  "status": "healthy"
}
```

### 6. Test Image Generation

```bash
curl -X POST https://nanobanana-api-854373302293.us-central1.run.app/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Medical illustration of a healthy human brain"}'
```

### 7. Go Back to Your Brain App

Once deployed, your brain visualization app at `http://localhost:5174/` will automatically:
1. Detect the NanoBanana API is available
2. Use it for image generation (no CORS errors!)
3. Generate beautiful brain visualization images

## What's Different

**Before (Placeholder):**
- No `/generate` endpoint
- No CORS headers
- Returns 404 for everything except root

**After (Real API):**
- Full `/generate` endpoint with DALL-E 3
- CORS properly configured for browser requests
- Detailed error handling and logging
- Health check endpoint

## Troubleshooting

**If deployment fails:**

1. Check you have Docker running:
   ```bash
   docker --version
   ```

2. Check you're authenticated with GCP:
   ```bash
   gcloud auth list
   gcloud config set project nanobanana-474220
   ```

3. Check Secret Manager has the key:
   ```bash
   gcloud secrets versions access latest --secret="GOOGLE_API_KEY" --project=nanobanana-474220
   ```

**If you see CORS errors after deployment:**

1. Check the service is running:
   ```bash
   gcloud run services describe nanobanana-api --region=us-central1 --project=nanobanana-474220
   ```

2. Check the logs:
   ```bash
   gcloud run logs read nanobanana-api --project=nanobanana-474220 --limit=50
   ```

## Cost Estimate

- **Cloud Run**: ~$0 (within free tier for this usage)
- **DALL-E 3 API**: ~$0.04 per image (standard quality)
- **Container Storage**: ~$0.10/month

For 100 brain images: approximately $4 in OpenAI costs.

## Next Steps After Deployment

Once deployed successfully:
1. The brain visualization app will work without CORS errors
2. Images will generate using DALL-E 3
3. You can remove the OpenRouter fallback if desired
4. Consider restricting CORS to your production domain in `server.js`

## Need Help?

Check the logs: `gcloud run logs read nanobanana-api --project=nanobanana-474220 --tail`
