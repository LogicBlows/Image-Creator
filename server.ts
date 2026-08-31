import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Lazy Google Gen AI client helper
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// -------------------------------------------------------------
// API Endpoints
// -------------------------------------------------------------

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    nanoBananaModel: 'gemini-3.1-flash-lite-image',
    timestamp: Date.now(),
  });
});

// 1. Refine Product Description & Extract Brand Identity DNA
app.post('/api/brand/refine-product', async (req, res) => {
  try {
    const { rawPrompt, existingName, existingCategory } = req.body;
    if (!rawPrompt && !existingName) {
      return res.status(400).json({ error: 'Please provide a product description or idea.' });
    }

    const ai = getAiClient();

    const systemInstruction = `You are a world-class creative brand director and industrial designer.
Your task is to take a product idea or raw description and flesh it out into a coherent, highly-detailed, visually consistent physical product identity.
Focus strictly on the PHYSICAL PRODUCT, its textures, materials, colors, logos, silhouettes, and lighting.
CRITICAL MANDATE: All advertising shoots must feature the product exclusively — NO humans, NO people, NO models, NO hands in any shot.`;

    const prompt = `Product idea/draft: "${rawPrompt || existingName}"
Category hint: "${existingCategory || 'General Product'}"

Generate a refined brand design identity including:
1. Catchy Brand & Product Name
2. Category
3. Detailed physical description highlighting exact form factor, textures, finishes, and distinctive logo/silhouette cues for visual consistency.
4. Catchy marketing tagline (5-8 words).
5. 3 to 4 key physical features (e.g., "brushed copper ring", "frosted matte glass", "laser etched crest").
6. 3 to 4 premium physical materials.
7. Exact 3-4 color palette with names and hex codes.
8. Overall Brand Vibe (e.g., "Minimalist Luxury", "Nordic Clean Tech", "Apothecary Heritage").
9. A master studio photograph prompt suitable for image generation of the product alone on a pedestal with studio lighting and zero people.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: 'Brand and product name' },
            category: { type: Type.STRING, description: 'Product category' },
            description: { type: Type.STRING, description: 'Detailed physical appearance description' },
            tagline: { type: Type.STRING, description: 'Memorable brand tagline' },
            keyFeatures: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Specific physical visual features'
            },
            materials: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Physical materials and textures'
            },
            colorPalette: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  hex: { type: Type.STRING },
                },
                required: ['name', 'hex']
              }
            },
            vibe: { type: Type.STRING, description: 'Design mood or aesthetic archetype' },
            masterPrompt: { type: Type.STRING, description: 'Optimized image generation prompt' }
          },
          required: ['name', 'category', 'description', 'tagline', 'keyFeatures', 'materials', 'colorPalette', 'vibe', 'masterPrompt']
        }
      }
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error('Error refining product:', error);
    res.status(500).json({ error: error.message || 'Failed to refine product description' });
  }
});

// 2. Generate Master Product Shot using Nano-Banana (gemini-3.1-flash-lite-image)
app.post('/api/brand/generate-master', async (req, res) => {
  try {
    const { product } = req.body;
    if (!product || !product.description) {
      return res.status(400).json({ error: 'Product details are required' });
    }

    const ai = getAiClient();

    // Construct an authoritative master prompt that defines the ground truth visual style
    const colorsList = (product.colorPalette || []).map((c: any) => `${c.name} (${c.hex})`).join(', ');
    const materialsList = (product.materials || []).join(', ');
    const featuresList = (product.keyFeatures || []).join(', ');

    const masterPrompt = `Commercial hero studio product photography of ${product.name}, ${product.description}.
Key visual signature: ${featuresList}.
Materials & finishes: ${materialsList}.
Color palette: ${colorsList}.
Setting: Placed elegantly on a minimalist architectural podium in an ultra-clean studio setting with soft directional key lighting, subtle ambient reflections, and crisp shadows.
Style: Premium commercial product photography, 8k resolution, razor sharp focus on the product, cinematic depth of field.
CRITICAL CONSTRAINT: Product photography only. Absolutely no people, no humans, no faces, no body parts, no hands. Only the clean standalone product and architectural plinth.`;

    // Nano-Banana model: 'gemini-3.1-flash-lite-image'
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-image',
      contents: {
        parts: [
          { text: masterPrompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: '1:1'
        }
      }
    });

    let base64Data: string | null = null;
    let mimeType = 'image/png';
    let textResponse = '';

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData?.data) {
        base64Data = part.inlineData.data;
        if (part.inlineData.mimeType) {
          mimeType = part.inlineData.mimeType;
        }
      } else if (part.text) {
        textResponse += part.text;
      }
    }

    if (!base64Data) {
      return res.status(500).json({
        error: 'Nano-Banana did not return image data. ' + (textResponse || 'Please try again.')
      });
    }

    const imageUrl = `data:${mimeType};base64,${base64Data}`;

    res.json({
      success: true,
      imageUrl,
      base64: base64Data,
      promptUsed: masterPrompt,
      modelUsed: 'gemini-3.1-flash-lite-image (Nano-Banana)'
    });
  } catch (error: any) {
    let errorMessage = error.message || 'Failed to generate master product image';
    if (error.status === 429 || errorMessage.includes('429') || errorMessage.includes('RESOURCE_EXHAUSTED') || errorMessage.includes('Quota exceeded')) {
      errorMessage = 'Image generation with Nano-Banana (gemini-3.1-flash-lite-image) requires an active paid tier or billing-enabled Gemini API key. Please select a paid API key via Settings / AI Studio key selector.';
    }
    console.error('Error generating master product image:', error);
    res.status(error.status === 429 ? 429 : 500).json({ error: errorMessage, isQuotaError: error.status === 429 || errorMessage.includes('paid tier') });
  }
});

// 3. Generate Specific Medium using Nano-Banana with Product Consistency
app.post('/api/brand/generate-medium', async (req, res) => {
  try {
    const {
      product,
      medium,
      masterImageBase64,
      customPrompt,
      moodSetting
    } = req.body;

    if (!product || !medium) {
      return res.status(400).json({ error: 'Product and medium configuration are required' });
    }

    const ai = getAiClient();

    const colorsList = (product.colorPalette || []).map((c: any) => `${c.name}`).join(', ');
    const materialsList = (product.materials || []).join(', ');
    const featuresList = (product.keyFeatures || []).join(', ');

    // Build medium-specific environment prompt
    let mediumContext = medium.promptGuidance || '';
    if (customPrompt) {
      mediumContext += ` Additional art direction: ${customPrompt}`;
    }
    if (moodSetting) {
      mediumContext += ` Atmosphere and lighting style: ${moodSetting}.`;
    }

    const consistencyPrompt = `Advertising campaign photograph showcasing the EXACT product from the reference: ${product.name} (${product.category}).
Brand tagline: "${product.tagline || ''}".
Product visual specifications: ${product.description}.
Key distinctive features: ${featuresList}.
Materials: ${materialsList}.
Color palette: ${colorsList}.

MEDIUM & ENVIRONMENT REQUIREMENTS:
${mediumContext}

CONSISTENCY MANDATE:
The product shown in this advertisement must be 100% visually identical to the product in the reference image (identical shape, silhouette, color tones, materials, textures, and details). Seamlessly integrate it into this authentic medium setting.

NEGATIVE CONSTRAINT (STRICT):
Commercial photography only. NO PEOPLE, NO HUMANS, NO FACES, NO BODIES, NO HANDS, NO SILHOUETTES anywhere in the entire image. The focus is purely on the environment, medium, and product.`;

    const contentsPayload: any = {
      parts: []
    };

    // If we have the master product shot, pass it inline for visual consistency!
    if (masterImageBase64) {
      // Strip data url prefix if present
      const cleanBase64 = masterImageBase64.replace(/^data:image\/[a-z]+;base64,/, '');
      contentsPayload.parts.push({
        inlineData: {
          mimeType: 'image/png',
          data: cleanBase64
        }
      });
    }

    contentsPayload.parts.push({
      text: consistencyPrompt
    });

    // Determine aspect ratio supported by Nano-Banana: "1:1", "3:4", "4:3", "9:16", "16:9"
    const validAspectRatios = ['1:1', '3:4', '4:3', '9:16', '16:9'];
    const targetAspectRatio = validAspectRatios.includes(medium.aspectRatio)
      ? medium.aspectRatio
      : '1:1';

    // Call Nano-Banana model
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-image',
      contents: contentsPayload,
      config: {
        imageConfig: {
          aspectRatio: targetAspectRatio
        }
      }
    });

    let base64Data: string | null = null;
    let mimeType = 'image/png';
    let textResponse = '';

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData?.data) {
        base64Data = part.inlineData.data;
        if (part.inlineData.mimeType) {
          mimeType = part.inlineData.mimeType;
        }
      } else if (part.text) {
        textResponse += part.text;
      }
    }

    if (!base64Data) {
      return res.status(500).json({
        error: 'Nano-Banana did not return image data for ' + medium.title + '. ' + (textResponse || 'Please try again.')
      });
    }

    const imageUrl = `data:${mimeType};base64,${base64Data}`;

    res.json({
      success: true,
      mediumId: medium.id,
      imageUrl,
      promptUsed: consistencyPrompt,
      aspectRatio: targetAspectRatio,
      modelUsed: 'gemini-3.1-flash-lite-image (Nano-Banana)'
    });
  } catch (error: any) {
    let errorMessage = error.message || 'Failed to generate medium image';
    if (error.status === 429 || errorMessage.includes('429') || errorMessage.includes('RESOURCE_EXHAUSTED') || errorMessage.includes('Quota exceeded')) {
      errorMessage = 'Image generation with Nano-Banana (gemini-3.1-flash-lite-image) requires an active paid tier or billing-enabled Gemini API key.';
    }
    console.error('Error generating medium image:', error);
    res.status(error.status === 429 ? 429 : 500).json({ error: errorMessage, isQuotaError: error.status === 429 || errorMessage.includes('paid tier') });
  }
});

// -------------------------------------------------------------
// Vite Middleware Setup & Server Start
// -------------------------------------------------------------
async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Brand Builder Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
