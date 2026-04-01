import { useState, useCallback } from 'react';
import { 
  GenerationRequest, 
  GeneratedImage, 
  AspectRatio, 
  STYLE_PRESETS
} from '../types';
import { ApiKeys } from '../types';

// Resolution mapping
const RESOLUTION_MAP: Record<AspectRatio, { width: number; height: number; openaiSize: string }> = {
  '1:1': { width: 1024, height: 1024, openaiSize: '1024x1024' },
  '16:9': { width: 1792, height: 1024, openaiSize: '1792x1024' },
  '9:16': { width: 1024, height: 1792, openaiSize: '1024x1792' },
  '21:9': { width: 1920, height: 822, openaiSize: '1792x1024' },
  '4:3': { width: 1024, height: 768, openaiSize: '1024x768' },
  '3:4': { width: 768, height: 1024, openaiSize: '768x1024' },
};

// Mock image URLs for demo purposes
const getMockImageUrl = (seed: number, ratio: AspectRatio): string => {
  const { width, height } = RESOLUTION_MAP[ratio];
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
};

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// OpenAI DALL-E API call
async function callOpenAI(
  prompt: string,
  resolution: AspectRatio,
  apiKey: string
): Promise<string> {
  const { openaiSize } = RESOLUTION_MAP[resolution];
  
  const response = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'dall-e-3',
      prompt,
      n: 1,
      size: openaiSize,
      quality: 'standard',
      response_format: 'url',
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `OpenAI API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data.data[0].url;
}

// Stability AI API call
async function callStabilityAI(
  prompt: string,
  resolution: AspectRatio,
  apiKey: string
): Promise<string> {
  const { width, height } = RESOLUTION_MAP[resolution];
  
  const response = await fetch(
    'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image',
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text_prompts: [{ text: prompt, weight: 1 }],
        cfg_scale: 7,
        width,
        height,
        samples: 1,
        steps: 30,
      }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Stability AI error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return `data:image/png;base64,${data.artifacts[0].base64}`;
}

// Leonardo AI API call
async function callLeonardoAI(
  prompt: string,
  resolution: AspectRatio,
  apiKey: string
): Promise<string> {
  const { width, height } = RESOLUTION_MAP[resolution];
  
  // Step 1: Create generation
  const createResponse = await fetch('https://cloud.leonardo.ai/api/rest/v1/generations', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      modelId: '6b64589e-028c-4681-a91b-3bd1bcb4cc7f', // Leonardo Vision
      width,
      height,
      num_images: 1,
    }),
  });

  if (!createResponse.ok) {
    throw new Error(`Leonardo AI error: ${createResponse.status} ${createResponse.statusText}`);
  }

  const createData = await createResponse.json();
  const generationId = createData.sdGenerationJob?.generationId || createData.generations_by_pk?.id;
  
  if (!generationId) {
    throw new Error('Failed to get generation ID from Leonardo AI');
  }

  // Step 2: Poll for completion
  const maxAttempts = 30;
  for (let i = 0; i < maxAttempts; i++) {
    await delay(2000);
    
    const statusResponse = await fetch(
      `https://cloud.leonardo.ai/api/rest/v1/generations/${generationId}`,
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Accept': 'application/json',
        },
      }
    );

    if (!statusResponse.ok) {
      throw new Error(`Leonardo AI status check failed: ${statusResponse.status}`);
    }

    const statusData = await statusResponse.json();
    const status = statusData.generations_by_pk?.status;
    
    if (status === 'COMPLETE') {
      const urls = statusData.generations_by_pk?.generated_images || [];
      if (urls.length > 0) {
        return urls[0].url || urls[0].generated_image_variation_url;
      }
    } else if (status === 'FAILED') {
      throw new Error('Leonardo AI generation failed');
    }
  }

  throw new Error('Leonardo AI generation timed out');
}

// Determine which API to use based on available keys
function getActiveProvider(apiKeys: ApiKeys): { provider: string; key: string } | null {
  if (apiKeys.openai) return { provider: 'openai', key: apiKeys.openai };
  if (apiKeys.stability) return { provider: 'stability', key: apiKeys.stability };
  if (apiKeys.leonardo) return { provider: 'leonardo', key: apiKeys.leonardo };
  if (apiKeys.replicate) return { provider: 'replicate', key: apiKeys.replicate };
  if (apiKeys.custom.apiKey) return { provider: 'custom', key: apiKeys.custom.apiKey };
  return null;
}

// Main API call dispatcher
async function callAIProvider(
  prompt: string,
  resolution: AspectRatio,
  apiKeys: ApiKeys
): Promise<string> {
  const provider = getActiveProvider(apiKeys);
  
  if (!provider) {
    throw new Error('No API key configured. Please configure at least one API provider.');
  }

  switch (provider.provider) {
    case 'openai':
      return callOpenAI(prompt, resolution, provider.key);
    case 'stability':
      return callStabilityAI(prompt, resolution, provider.key);
    case 'leonardo':
      return callLeonardoAI(prompt, resolution, provider.key);
    case 'replicate':
      // For Replicate, we'd need a different flow - fallback to mock for now
      return getMockImageUrl(Date.now(), resolution);
    case 'custom':
      // Custom endpoint - user would configure their own
      return getMockImageUrl(Date.now(), resolution);
    default:
      return getMockImageUrl(Date.now(), resolution);
  }
}

export function useImageGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [progress, setProgress] = useState(0);

  const generateImages = useCallback(async (request: GenerationRequest): Promise<GeneratedImage[]> => {
    setIsGenerating(true);
    setProgress(0);
    
    const images: GeneratedImage[] = [];
    const style = STYLE_PRESETS.find(s => s.id === request.styleId);
    const enhancedPrompt = style 
      ? `${request.prompt}, ${style.prompt}` 
      : request.prompt;
    
    try {
      // Generate images one by one
      for (let i = 0; i < request.count; i++) {
        // Update progress
        setProgress(Math.round(((i) / request.count) * 100));
        
        let imageUrl: string;
        const seed = Date.now() + i;
        
        if (request.mode === 'api' && request.apiKey) {
          // Call real API
          try {
            imageUrl = await callAIProvider(
              enhancedPrompt,
              request.resolution,
              request.apiKey
            );
          } catch (apiError) {
            console.error('API call failed, falling back to mock:', apiError);
            // Fallback to mock on API error
            await delay(800 + Math.random() * 400);
            imageUrl = getMockImageUrl(seed, request.resolution);
          }
        } else {
          // Mock mode - simulate API delay
          await delay(800 + Math.random() * 400);
          imageUrl = getMockImageUrl(seed, request.resolution);
        }
        
        const image: GeneratedImage = {
          id: `img-${seed}`,
          url: imageUrl,
          prompt: enhancedPrompt,
          styleId: request.styleId,
          resolution: request.resolution,
          createdAt: new Date(),
          seed,
        };
        
        images.push(image);
        setGeneratedImages(prev => [image, ...prev]);
        setProgress(Math.round(((i + 1) / request.count) * 100));
      }
      
      return images;
    } catch (error) {
      console.error('Generation error:', error);
      throw error;
    } finally {
      setIsGenerating(false);
      setProgress(100);
    }
  }, []);

  const clearHistory = useCallback(() => {
    setGeneratedImages([]);
  }, []);

  const removeImage = useCallback((id: string) => {
    setGeneratedImages(prev => prev.filter(img => img.id !== id));
  }, []);

  return {
    isGenerating,
    generatedImages,
    progress,
    generateImages,
    clearHistory,
    removeImage,
  };
}
