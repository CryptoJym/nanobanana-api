require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const PORT = process.env.PORT || 8080;

// Configure CORS to allow requests from your frontend
app.use(cors({
  origin: '*', // In production, replace with your actual domain
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'X-Project-ID', 'Authorization']
}));

app.use(express.json());

// Initialize Google GenAI client (new SDK)
const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY
});

// Model configuration for Gemini Flash Image (Nano Banana)
const MODEL_NAME = 'gemini-2.5-flash-image';

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    service: 'NanoBanana API',
    model: MODEL_NAME,
    nickname: 'Nano Banana',
    version: '2.0.0',
    status: 'healthy',
    sdk: '@google/genai (official)',
    endpoints: [
      'GET / - Health check',
      'POST /generate - Generate brain visualization image using Gemini Flash Image'
    ]
  });
});

// Image generation endpoint using Gemini Flash Image
app.post('/generate', async (req, res) => {
  try {
    const { prompt, size = '1024x1024', quality = 'standard', n = 1 } = req.body;

    if (!prompt) {
      return res.status(400).json({
        error: 'Missing required field: prompt'
      });
    }

    console.log(`🍌 Generating image with ${MODEL_NAME} (Nano Banana)...`);
    console.log(`📝 Prompt: ${prompt.substring(0, 100)}...`);

    // Generate image using Gemini Flash Image
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt
    });

    console.log('✅ Response received from Gemini');

    // Extract image data from response
    let imageData = null;
    let imageFormat = 'png';

    for (const candidate of response.candidates || []) {
      for (const part of candidate.content?.parts || []) {
        if (part.inlineData) {
          imageData = part.inlineData.data;
          imageFormat = part.inlineData.mimeType?.split('/')[1] || 'png';
          console.log(`🖼️  Image extracted: ${part.inlineData.mimeType}`);
          break;
        }
      }
      if (imageData) break;
    }

    if (!imageData) {
      console.error('❌ No image data found in response');
      return res.status(400).json({
        error: 'No image generated',
        message: 'Gemini did not return image data in the response',
        model: MODEL_NAME
      });
    }

    // Convert base64 to data URI
    const imageUrl = `data:image/${imageFormat};base64,${imageData}`;

    console.log('✅ Image successfully generated!');

    // Return in a format compatible with both NanoBanana and OpenAI response structures
    res.json({
      image_url: imageUrl,
      url: imageUrl,
      data: [{ url: imageUrl }],
      created: Date.now(),
      model: MODEL_NAME,
      format: imageFormat,
      size: size
    });

  } catch (error) {
    console.error('❌ Error generating image with Gemini:', error);

    res.status(500).json({
      error: 'Failed to generate image with Gemini Flash Image',
      message: error.message,
      model: MODEL_NAME,
      details: error.response?.data || error.toString()
    });
  }
});

// Handle OPTIONS preflight requests
app.options('*', cors());

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`🍌 NanoBanana API Server Running`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`📡 Port: ${PORT}`);
  console.log(`🤖 Model: ${MODEL_NAME} (Nano Banana)`);
  console.log(`🔑 API Key: ${process.env.GOOGLE_API_KEY ? '✅ Configured' : '❌ MISSING'}`);
  console.log(`📦 SDK: @google/genai (official)`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
});
