# NanoBanana API

AI-powered brain visualization image generation service for the Brain Visualization App.

## Features

- **CORS Enabled**: Properly configured for browser requests from localhost and production
- **DALL-E 3 Integration**: High-quality medical illustration generation using OpenAI's DALL-E 3
- **Cloud Run Ready**: Containerized and ready for Google Cloud Run deployment
- **Health Checks**: Built-in health check endpoint for monitoring

## Local Development

### Prerequisites
- Node.js 18+
- Docker (for containerization)
- Google Cloud SDK (for deployment)

### Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Edit `.env` and add your OpenAI API key:
```
OPENAI_API_KEY=sk-...your-key-here
```

3. Start the development server:
```bash
npm start
```

The API will be available at `http://localhost:8080`

### Testing Locally

Test the health endpoint:
```bash
curl http://localhost:8080/
```

Test image generation:
```bash
curl -X POST http://localhost:8080/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Medical illustration of a healthy human brain, cross-sectional view"}'
```

## Deployment to Google Cloud Run

### Prerequisites

1. Ensure you have the OpenAI API key stored in GCP Secret Manager:
```bash
echo -n "sk-your-openai-key" | gcloud secrets create OPENAI_API_KEY \
  --data-file=- \
  --project=nanobanana-474220
```

2. Make the deploy script executable:
```bash
chmod +x deploy.sh
```

### Deploy

Run the deployment script:
```bash
./deploy.sh
```

This will:
1. Build the Docker container
2. Push to Artifact Registry
3. Deploy to Cloud Run with CORS enabled
4. Configure the OpenAI API key from Secret Manager

### Manual Deployment

If you prefer manual deployment:

```bash
# Build and push
docker build -t us-central1-docker.pkg.dev/nanobanana-474220/nanobanana/nanobanana-api:latest .
docker push us-central1-docker.pkg.dev/nanobanana-474220/nanobanana/nanobanana-api:latest

# Deploy to Cloud Run
gcloud run deploy nanobanana-api \
  --image us-central1-docker.pkg.dev/nanobanana-474220/nanobanana/nanobanana-api:latest \
  --platform managed \
  --region us-central1 \
  --project nanobanana-474220 \
  --allow-unauthenticated \
  --port 8080 \
  --set-secrets OPENAI_API_KEY=OPENAI_API_KEY:latest
```

## API Endpoints

### GET /
Health check endpoint.

**Response:**
```json
{
  "service": "NanoBanana API",
  "version": "1.0.0",
  "status": "healthy",
  "endpoints": [...]
}
```

### POST /generate
Generate a brain visualization image.

**Request:**
```json
{
  "prompt": "Medical illustration showing side-by-side comparison...",
  "size": "1024x1024",
  "quality": "standard",
  "n": 1
}
```

**Response:**
```json
{
  "image_url": "https://...",
  "url": "https://...",
  "data": [{"url": "https://..."}],
  "created": 1234567890,
  "model": "dall-e-3"
}
```

## CORS Configuration

The API is configured to accept requests from:
- `http://localhost:5173` (Vite dev server)
- `http://localhost:5174` (alternate port)
- All origins (`*`) in the current configuration

For production, update `server.js` to restrict CORS to your specific domain.

## Troubleshooting

### CORS Errors
If you see CORS errors:
1. Verify the API is deployed and running
2. Check Cloud Run logs: `gcloud run logs read nanobanana-api --project=nanobanana-474220`
3. Ensure the service allows unauthenticated requests

### Image Generation Failures
- Verify OpenAI API key is correctly set in Secret Manager
- Check quota limits on your OpenAI account
- Review Cloud Run logs for detailed error messages

## Environment Variables

- `OPENAI_API_KEY`: OpenAI API key for DALL-E 3 (required)
- `PORT`: Server port (default: 8080, Cloud Run will override)
- `NODE_ENV`: Environment mode (default: production)

## License

Proprietary - Brain Visualization App
