import { STYLE_PRESETS } from '../types';

// Keywords untuk mendeteksi setiap style
const STYLE_KEYWORDS: Record<string, string[]> = {
  realistic: [
    'photo', 'photograph', 'realistic', 'real', 'lifelike', 'portrait',
    'camera', 'shot', 'capture', 'nature', 'landscape', 'person', 'people',
    'face', 'studio', 'professional', 'headshot', 'documentary', 'photojournalistic',
    'wedding', 'street photography', 'macro', 'wildlife', 'architecture'
  ],
  anime: [
    'anime', 'manga', 'japanese', 'kawaii', 'chibi', 'otaku', 'ghibli',
    'studio ghibli', 'waifu', 'hentai', 'seinen', 'shounen', 'shoujo',
    'doujin', 'cosplay', 'sakura', 'kawaii', 'baka', 'senpai', 'kouhai',
    'mecha', 'shonen', 'shojo', 'cell shaded', 'cel shaded'
  ],
  'digital-art': [
    'digital art', 'digital', 'concept art', 'illustration', 'artwork',
    'fantasy', 'sci-fi', 'science fiction', 'character design', 'game art',
    'matte painting', 'environment art', 'artstation', 'deviantart',
    'digital painting', 'graphic design', 'vector art', 'flat design'
  ],
  'oil-painting': [
    'oil painting', 'oil', 'painting', 'canvas', 'brush', 'brushstrokes',
    'brush strokes', 'classical', 'renaissance', 'baroque', 'impressionist',
    'impressionism', 'monet', 'van gogh', 'rembrandt', 'vermeer',
    'museum', 'gallery', 'fine art', 'traditional art', 'painterly'
  ],
  '3d-render': [
    '3d', '3d render', 'render', 'blender', 'cinema 4d', 'octane',
    'ray tracing', 'volumetric', 'octane render', 'unreal engine',
    'unity', 'maya', '3ds max', 'zbrush', 'substance', 'pbr',
    'physically based', 'ray-traced', 'global illumination', 'gi',
    '3d model', '3d modeling', 'cgi', 'computer generated'
  ],
  watercolor: [
    'watercolor', 'watercolour', 'water color', 'aquarelle', 'wet',
    'flowing', 'splatter', 'wash', 'transparent', 'soft', 'delicate',
    'pastel', 'light colors', 'airy', 'dreamy', 'ethereal'
  ],
  cyberpunk: [
    'cyberpunk', 'neon', 'futuristic', 'dystopian', 'sci-fi city',
    'hologram', 'holographic', 'synthwave', 'retrowave', 'vaporwave',
    'blade runner', 'neuromancer', 'matrix', 'high tech', 'low life',
    'chrome', 'metallic', 'glitch', 'led lights', 'dystopia'
  ],
  minimalist: [
    'minimalist', 'minimal', 'simple', 'clean', 'geometric', 'abstract',
    'negative space', 'monochrome', 'modern', 'contemporary', 'bauhaus',
    'scandinavian', 'japanese design', 'zen', 'uncluttered', 'sparse',
    'whitespace', 'white space', 'flat', 'basic', 'essential'
  ]
};

export interface StyleDetectionResult {
  detectedStyleId: string | null;
  confidence: number;
  matchedKeywords: string[];
  allMatches: Array<{
    styleId: string;
    styleName: string;
    score: number;
    keywords: string[];
  }>;
}

export function detectStyleFromPrompt(prompt: string): StyleDetectionResult {
  const normalizedPrompt = prompt.toLowerCase().trim();
  
  if (!normalizedPrompt) {
    return {
      detectedStyleId: null,
      confidence: 0,
      matchedKeywords: [],
      allMatches: []
    };
  }

  const scores: Array<{
    styleId: string;
    styleName: string;
    score: number;
    keywords: string[];
  }> = [];

  // Hitung skor untuk setiap style
  for (const style of STYLE_PRESETS) {
    const keywords = STYLE_KEYWORDS[style.id] || [];
    const matchedKeywords: string[] = [];
    let score = 0;

    for (const keyword of keywords) {
      if (normalizedPrompt.includes(keyword)) {
        matchedKeywords.push(keyword);
        // Keyword yang lebih panjang mendapat skor lebih tinggi (lebih spesifik)
        score += keyword.length * 2;
      }
    }

    scores.push({
      styleId: style.id,
      styleName: style.name,
      score,
      keywords: matchedKeywords
    });
  }

  // Urutkan berdasarkan skor
  scores.sort((a, b) => b.score - a.score);

  const topMatch = scores[0];
  const totalScore = scores.reduce((sum, s) => sum + s.score, 0);
  
  // Hitung confidence (0-100)
  const confidence = totalScore > 0 
    ? Math.round((topMatch.score / totalScore) * 100) 
    : 0;

  // Minimum threshold untuk mendeteksi
  const MIN_SCORE = 4;
  
  if (topMatch.score >= MIN_SCORE && confidence >= 40) {
    return {
      detectedStyleId: topMatch.styleId,
      confidence,
      matchedKeywords: topMatch.keywords,
      allMatches: scores.filter(s => s.score > 0)
    };
  }

  return {
    detectedStyleId: null,
    confidence: 0,
    matchedKeywords: [],
    allMatches: scores.filter(s => s.score > 0)
  };
}

// Get style suggestion based on partial prompt
export function getStyleSuggestions(prompt: string): string[] {
  const result = detectStyleFromPrompt(prompt);
  
  if (result.detectedStyleId) {
    return [result.detectedStyleId];
  }

  // Return top 2 matches if no strong detection
  return result.allMatches.slice(0, 2).map(m => m.styleId);
}
