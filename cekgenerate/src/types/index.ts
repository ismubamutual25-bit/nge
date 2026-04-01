export type AspectRatio = '1:1' | '16:9' | '9:16' | '21:9' | '4:3' | '3:4';

export type ImageResolution = {
  ratio: AspectRatio;
  width: number;
  height: number;
  label: string;
  description: string;
};

export type StylePreset = {
  id: string;
  name: string;
  description: string;
  icon: string;
  prompt: string;
};

export type GenerationMode = 'mock' | 'api';

export type GeneratedImage = {
  id: string;
  url: string;
  prompt: string;
  styleId: string;
  resolution: AspectRatio;
  createdAt: Date;
  seed: number;
};

export type ApiKeys = {
  openai: string;
  stability: string;
  leonardo: string;
  replicate: string;
  custom: {
    baseUrl: string;
    apiKey: string;
    modelName: string;
  };
};

export type GenerationRequest = {
  prompt: string;
  styleId: string;
  resolution: AspectRatio;
  count: number;
  mode: GenerationMode;
  apiKey?: ApiKeys;
};

export const RESOLUTIONS: ImageResolution[] = [
  { ratio: '1:1', width: 1024, height: 1024, label: 'Square', description: 'Instagram Posts, Profile Pictures' },
  { ratio: '16:9', width: 1792, height: 1024, label: 'Widescreen', description: 'Desktop Wallpapers, YouTube Thumbnails' },
  { ratio: '9:16', width: 1024, height: 1792, label: 'Portrait', description: 'Instagram Stories, TikTok, Mobile Wallpapers' },
  { ratio: '21:9', width: 1920, height: 822, label: 'Ultrawide', description: 'Ultrawide Monitors, Cinematic' },
  { ratio: '4:3', width: 1024, height: 768, label: 'Standard', description: 'Presentations, Classic Photos' },
  { ratio: '3:4', width: 768, height: 1024, label: 'Vertical', description: 'Portraits, Pinterest Posts' },
];

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'realistic',
    name: 'Photorealistic',
    description: 'Ultra-detailed, lifelike images',
    icon: '📷',
    prompt: 'photorealistic, highly detailed, 8k resolution, professional photography, sharp focus, natural lighting',
  },
  {
    id: 'anime',
    name: 'Anime Style',
    description: 'Japanese animation aesthetic',
    icon: '🎌',
    prompt: 'anime style, manga illustration, vibrant colors, detailed anime art, studio ghibli inspired',
  },
  {
    id: 'digital-art',
    name: 'Digital Art',
    description: 'Modern digital illustration',
    icon: '🎨',
    prompt: 'digital art, concept art, vibrant colors, detailed illustration, artstation trending',
  },
  {
    id: 'oil-painting',
    name: 'Oil Painting',
    description: 'Classic painterly style',
    icon: '🖼️',
    prompt: 'oil painting, classical art style, rich textures, brush strokes visible, museum quality',
  },
  {
    id: '3d-render',
    name: '3D Render',
    description: 'Computer generated 3D graphics',
    icon: '🎭',
    prompt: '3d render, octane render, cinema 4d, blender, ray tracing, volumetric lighting, detailed textures',
  },
  {
    id: 'watercolor',
    name: 'Watercolor',
    description: 'Soft watercolor painting',
    icon: '💧',
    prompt: 'watercolor painting, soft edges, flowing colors, artistic, hand-painted look, delicate washes',
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    description: 'Futuristic neon aesthetic',
    icon: '⚡',
    prompt: 'cyberpunk style, neon lights, futuristic city, high tech, dystopian atmosphere, glowing accents',
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Clean and simple design',
    icon: '◻️',
    prompt: 'minimalist design, clean composition, simple shapes, negative space, modern aesthetic, uncluttered',
  },
];
