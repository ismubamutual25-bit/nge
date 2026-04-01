/**
 * API Configuration for Pro Image Generator
 * 
 * This file contains configuration for connecting to various AI image generation APIs.
 * To use API mode, uncomment and configure the desired provider below.
 */

export interface ApiConfig {
  provider: 'openai' | 'stability' | 'leonardo' | 'custom';
  apiKey: string;
  baseUrl?: string;
  model?: string;
}

// OpenAI DALL-E Configuration
export const OPENAI_CONFIG: ApiConfig = {
  provider: 'openai',
  apiKey: (import.meta as any).env?.VITE_OPENAI_API_KEY || '',
  model: 'dall-e-3', // or 'dall-e-2'
};

// Stability AI Configuration
export const STABILITY_CONFIG: ApiConfig = {
  provider: 'stability',
  apiKey: (import.meta as any).env?.VITE_STABILITY_API_KEY || '',
  model: 'stable-diffusion-xl-1024-v1-0',
};

// Leonardo AI Configuration
export const LEONARDO_CONFIG: ApiConfig = {
  provider: 'leonardo',
  apiKey: (import.meta as any).env?.VITE_LEONARDO_API_KEY || '',
};

/**
 * Example API call for OpenAI DALL-E 3
 */
export async function generateWithOpenAI(
  prompt: string,
  size: '1024x1024' | '1792x1024' | '1024x1792' = '1024x1024'
): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_CONFIG.apiKey}`,
    },
    body: JSON.stringify({
      model: OPENAI_CONFIG.model,
      prompt,
      n: 1,
      size,
      quality: 'standard',
      response_format: 'url',
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.data[0].url;
}

/**
 * Example API call for Stability AI
 */
export async function generateWithStability(
  prompt: string,
  width: number = 1024,
  height: number = 1024
): Promise<string> {
  const formData = new FormData();
  formData.append('prompt', prompt);
  formData.append('width', width.toString());
  formData.append('height', height.toString());
  formData.append('samples', '1');
  formData.append('steps', '30');

  const response = await fetch(
    'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image',
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${STABILITY_CONFIG.apiKey}`,
        'Accept': 'application/json',
      },
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(`Stability API error: ${response.statusText}`);
  }

  const data = await response.json();
  // Convert base64 to data URL
  return `data:image/png;base64,${data.artifacts[0].base64}`;
}

/**
 * Environment Variables Required:
 * 
 * VITE_OPENAI_API_KEY=your_openai_api_key_here
 * VITE_STABILITY_API_KEY=your_stability_api_key_here
 * VITE_LEONARDO_API_KEY=your_leonardo_api_key_here
 * 
 * Create a .env file in the project root and add your API keys.
 * Never commit this file to version control!
 */

// Resolution mapping for APIs
export const RESOLUTION_MAP: Record<string, { openai: string; stability: { w: number; h: number } }> = {
  '1:1': { openai: '1024x1024', stability: { w: 1024, h: 1024 } },
  '16:9': { openai: '1792x1024', stability: { w: 1024, h: 576 } },
  '9:16': { openai: '1024x1792', stability: { w: 576, h: 1024 } },
  '21:9': { openai: '1792x768', stability: { w: 1024, h: 432 } },
  '4:3': { openai: '1024x768', stability: { w: 1024, h: 768 } },
  '3:4': { openai: '768x1024', stability: { w: 768, h: 1024 } },
};
