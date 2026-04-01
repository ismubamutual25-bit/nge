// Random prompts optimized for stock photo sales
// Based on trending categories and high-demand themes

export interface PromptTemplate {
  id: string;
  category: string;
  categoryIcon: string;
  prompt: string;
  style: string;
  salesScore: number; // 1-100
  trending: boolean;
  keywords: string[];
  targetAudience: string;
  useCase: string;
}

const promptTemplates: PromptTemplate[] = [
  // Business & Corporate
  {
    id: 'biz-1',
    category: 'Business & Corporate',
    categoryIcon: '💼',
    prompt: 'Professional diverse team collaborating in modern open office space, natural lighting, laptops and digital tablets on desk, glass walls, plants, contemporary architecture',
    style: 'photorealistic',
    salesScore: 95,
    trending: true,
    keywords: ['teamwork', 'diversity', 'office', 'collaboration', 'corporate'],
    targetAudience: 'Companies, HR, Marketing',
    useCase: 'Website headers, presentations, annual reports'
  },
  {
    id: 'biz-2',
    category: 'Business & Corporate',
    categoryIcon: '💼',
    prompt: 'Businesswoman giving presentation to colleagues in bright conference room, data charts on screen, professional attire, confident expression, modern interior',
    style: 'photorealistic',
    salesScore: 92,
    trending: true,
    keywords: ['leadership', 'presentation', 'women in business', 'corporate'],
    targetAudience: 'Corporate training, leadership blogs',
    useCase: 'Training materials, business articles'
  },
  {
    id: 'biz-3',
    category: 'Business & Corporate',
    categoryIcon: '💼',
    prompt: 'Close up of hands shaking after successful business deal, blurred office background, warm tones, professional setting, partnership concept',
    style: 'photorealistic',
    salesScore: 88,
    trending: false,
    keywords: ['partnership', 'deal', 'success', 'handshake'],
    targetAudience: 'Legal, consulting firms',
    useCase: 'Contract pages, partnership announcements'
  },

  // Technology
  {
    id: 'tech-1',
    category: 'Technology',
    categoryIcon: '💻',
    prompt: 'Futuristic AI robot assistant helping human with digital tasks, holographic interface, blue and purple lighting, sleek modern design, innovation concept',
    style: 'digital_art',
    salesScore: 98,
    trending: true,
    keywords: ['AI', 'artificial intelligence', 'robot', 'future', 'innovation'],
    targetAudience: 'Tech companies, AI startups',
    useCase: 'Tech blogs, AI product pages, presentations'
  },
  {
    id: 'tech-2',
    category: 'Technology',
    categoryIcon: '💻',
    prompt: 'Person working on multiple monitors displaying code and data visualization, dark room with RGB lighting, developer workspace, programming concept',
    style: 'cyberpunk',
    salesScore: 90,
    trending: true,
    keywords: ['coding', 'developer', 'programming', 'data', 'tech workspace'],
    targetAudience: 'Software companies, bootcamps',
    useCase: 'Tech recruitment, coding tutorials'
  },
  {
    id: 'tech-3',
    category: 'Technology',
    categoryIcon: '💻',
    prompt: 'Smart home devices interconnected with glowing connection lines, modern living room, IoT concept, ambient lighting, minimalist interior',
    style: 'digital_art',
    salesScore: 85,
    trending: true,
    keywords: ['smart home', 'IoT', 'connected', 'automation', 'lifestyle'],
    targetAudience: 'Smart home brands, tech retailers',
    useCase: 'Product pages, tech reviews'
  },

  // Health & Wellness
  {
    id: 'health-1',
    category: 'Health & Wellness',
    categoryIcon: '🧘',
    prompt: 'Serene person meditating in peaceful zen garden, morning sunlight, soft focus background with bamboo and stones, mindfulness concept, wellness lifestyle',
    style: 'photorealistic',
    salesScore: 94,
    trending: true,
    keywords: ['meditation', 'mindfulness', 'wellness', 'peace', 'mental health'],
    targetAudience: 'Wellness apps, health blogs, therapy practices',
    useCase: 'Mental health articles, meditation apps'
  },
  {
    id: 'health-2',
    category: 'Health & Wellness',
    categoryIcon: '🧘',
    prompt: 'Fresh organic healthy food arrangement on marble table, colorful fruits and vegetables, clean eating concept, bright natural lighting, top-down view',
    style: 'photorealistic',
    salesScore: 91,
    trending: false,
    keywords: ['healthy eating', 'organic', 'nutrition', 'food', 'wellness'],
    targetAudience: 'Nutritionists, health food brands',
    useCase: 'Diet blogs, restaurant menus, health apps'
  },
  {
    id: 'health-3',
    category: 'Health & Wellness',
    categoryIcon: '🧘',
    prompt: 'Person doing yoga on beach at sunrise, silhouette pose, golden hour lighting, ocean waves, fitness and wellness concept, peaceful atmosphere',
    style: 'photorealistic',
    salesScore: 89,
    trending: true,
    keywords: ['yoga', 'fitness', 'beach', 'sunrise', 'exercise'],
    targetAudience: 'Fitness brands, wellness retreats',
    useCase: 'Gym websites, wellness campaigns'
  },

  // Finance & Investment
  {
    id: 'finance-1',
    category: 'Finance & Investment',
    categoryIcon: '📈',
    prompt: 'Abstract cryptocurrency and blockchain visualization, golden bitcoin coins with digital network connections, dark background, investment concept, modern finance',
    style: 'digital_art',
    salesScore: 93,
    trending: true,
    keywords: ['crypto', 'bitcoin', 'blockchain', 'investment', 'fintech'],
    targetAudience: 'Crypto platforms, investment apps',
    useCase: 'Finance articles, trading platforms'
  },
  {
    id: 'finance-2',
    category: 'Finance & Investment',
    categoryIcon: '📈',
    prompt: 'Business person analyzing stock market charts on tablet, modern office background, data visualization, financial growth concept, professional setting',
    style: 'photorealistic',
    salesScore: 87,
    trending: false,
    keywords: ['stocks', 'trading', 'finance', 'analytics', 'growth'],
    targetAudience: 'Brokerage firms, financial advisors',
    useCase: 'Investment websites, trading tutorials'
  },
  {
    id: 'finance-3',
    category: 'Finance & Investment',
    categoryIcon: '📈',
    prompt: 'Piggy bank with growing plant coins sprouting, savings and investment growth concept, minimalist white background, financial planning, money management',
    style: 'minimalist',
    salesScore: 82,
    trending: false,
    keywords: ['savings', 'growth', 'investment', 'financial planning'],
    targetAudience: 'Banks, financial planners',
    useCase: 'Savings campaigns, financial literacy'
  },

  // Education & Learning
  {
    id: 'edu-1',
    category: 'Education & Learning',
    categoryIcon: '📚',
    prompt: 'Diverse students studying together in modern library, books and laptops, collaborative learning, bright airy space, educational environment',
    style: 'photorealistic',
    salesScore: 88,
    trending: true,
    keywords: ['students', 'education', 'learning', 'library', 'collaboration'],
    targetAudience: 'Universities, online learning platforms',
    useCase: 'Educational websites, course materials'
  },
  {
    id: 'edu-2',
    category: 'Education & Learning',
    categoryIcon: '📚',
    prompt: 'Child exploring virtual reality education app, amazed expression, colorful digital elements floating around, future of learning, STEM education',
    style: 'digital_art',
    salesScore: 91,
    trending: true,
    keywords: ['edtech', 'VR', 'children', 'future education', 'STEM'],
    targetAudience: 'EdTech companies, schools',
    useCase: 'Educational product marketing, school websites'
  },

  // Nature & Environment
  {
    id: 'nature-1',
    category: 'Nature & Environment',
    categoryIcon: '🌿',
    prompt: 'Majestic mountain landscape reflected in crystal clear lake, sunrise golden hour, dramatic clouds, pristine wilderness, nature photography',
    style: 'photorealistic',
    salesScore: 96,
    trending: false,
    keywords: ['landscape', 'mountains', 'nature', 'reflection', 'scenic'],
    targetAudience: 'Travel agencies, environmental organizations',
    useCase: 'Travel blogs, wall art, calendars'
  },
  {
    id: 'nature-2',
    category: 'Nature & Environment',
    categoryIcon: '🌿',
    prompt: 'Green sustainable city concept with solar panels, vertical gardens on buildings, clean energy, eco-friendly urban planning, bright future',
    style: 'digital_art',
    salesScore: 89,
    trending: true,
    keywords: ['sustainability', 'green energy', 'eco', 'future city', 'environment'],
    targetAudience: 'Environmental organizations, green tech companies',
    useCase: 'Sustainability reports, eco campaigns'
  },

  // Real Estate & Architecture
  {
    id: 'realestate-1',
    category: 'Real Estate',
    categoryIcon: '🏠',
    prompt: 'Luxurious modern living room interior with floor-to-ceiling windows, city view at dusk, contemporary furniture, warm ambient lighting, real estate photography',
    style: 'photorealistic',
    salesScore: 94,
    trending: true,
    keywords: ['interior', 'luxury', 'modern', 'real estate', 'architecture'],
    targetAudience: 'Real estate agents, interior designers',
    useCase: 'Property listings, home decor sites'
  },
  {
    id: 'realestate-2',
    category: 'Real Estate',
    categoryIcon: '🏠',
    prompt: 'Cozy Scandinavian style bedroom with natural materials, soft textiles, wooden accents, plants, hygge concept, peaceful sleeping space',
    style: 'photorealistic',
    salesScore: 88,
    trending: true,
    keywords: ['bedroom', 'cozy', 'scandinavian', 'interior design', 'hygge'],
    targetAudience: 'Furniture brands, home decor blogs',
    useCase: 'Interior design inspiration, furniture ads'
  },

  // Food & Lifestyle
  {
    id: 'food-1',
    category: 'Food & Lifestyle',
    categoryIcon: '🍕',
    prompt: 'Artisanal coffee being poured into ceramic cup, latte art, rustic wooden table, morning sunlight, cafe atmosphere, coffee shop aesthetic',
    style: 'photorealistic',
    salesScore: 90,
    trending: true,
    keywords: ['coffee', 'cafe', 'latte art', 'morning', 'lifestyle'],
    targetAudience: 'Coffee brands, cafe owners',
    useCase: 'Menu designs, cafe marketing, social media'
  },
  {
    id: 'food-2',
    category: 'Food & Lifestyle',
    categoryIcon: '🍕',
    prompt: 'Homemade pasta dish with fresh ingredients, basil and tomatoes, rustic Italian kitchen background, food photography, warm tones',
    style: 'photorealistic',
    salesScore: 86,
    trending: false,
    keywords: ['food', 'pasta', 'Italian', 'cooking', 'homemade'],
    targetAudience: 'Restaurants, food bloggers',
    useCase: 'Recipe sites, restaurant marketing'
  },

  // Social Media & Marketing
  {
    id: 'social-1',
    category: 'Social Media',
    categoryIcon: '📱',
    prompt: 'Influencer creating content with ring light and smartphone, colorful background, social media icons floating, modern content creator setup',
    style: 'digital_art',
    salesScore: 87,
    trending: true,
    keywords: ['social media', 'influencer', 'content creator', 'marketing'],
    targetAudience: 'Marketing agencies, social platforms',
    useCase: 'Social media guides, marketing courses'
  },

  // Abstract & Creative
  {
    id: 'abstract-1',
    category: 'Abstract & Art',
    categoryIcon: '🎨',
    prompt: 'Abstract fluid art with gold and black colors, marble texture effect, luxury aesthetic, modern art, decorative background',
    style: 'digital_art',
    salesScore: 85,
    trending: false,
    keywords: ['abstract', 'fluid art', 'gold', 'luxury', 'decorative'],
    targetAudience: 'Designers, luxury brands',
    useCase: 'Backgrounds, print designs, wallpapers'
  },

  // Remote Work
  {
    id: 'remote-1',
    category: 'Remote Work',
    categoryIcon: '🏡',
    prompt: 'Happy professional working from cozy home office, laptop on desk, plants and natural light, work-life balance concept, modern home setup',
    style: 'photorealistic',
    salesScore: 93,
    trending: true,
    keywords: ['remote work', 'home office', 'work from home', 'freelancer'],
    targetAudience: 'Remote work platforms, productivity apps',
    useCase: 'WFH articles, remote job postings'
  },

  // E-commerce
  {
    id: 'ecom-1',
    category: 'E-commerce',
    categoryIcon: '🛒',
    prompt: 'Satisfied customer receiving package at doorstep, delivery concept, online shopping, happy expression, modern home entrance',
    style: 'photorealistic',
    salesScore: 84,
    trending: false,
    keywords: ['delivery', 'shopping', 'e-commerce', 'package', 'customer'],
    targetAudience: 'E-commerce platforms, delivery services',
    useCase: 'Shopping apps, delivery confirmations'
  },

  // AI & Automation (2024-2025 Trending)
  {
    id: 'ai-1',
    category: 'AI & Automation',
    categoryIcon: '🤖',
    prompt: 'Human hand touching robot hand, connection of human and artificial intelligence, neural network visualization, blue and gold tones, futuristic concept',
    style: 'digital_art',
    salesScore: 99,
    trending: true,
    keywords: ['AI', 'artificial intelligence', 'robot', 'automation', 'future'],
    targetAudience: 'Tech companies, AI startups, tech blogs',
    useCase: 'AI product pages, tech articles, presentations'
  },
  {
    id: 'ai-2',
    category: 'AI & Automation',
    categoryIcon: '🤖',
    prompt: 'ChatGPT and AI assistant concept, person using laptop with AI chat interface, modern workspace, technology innovation, productivity',
    style: 'photorealistic',
    salesScore: 97,
    trending: true,
    keywords: ['ChatGPT', 'AI assistant', 'machine learning', 'productivity'],
    targetAudience: 'Software companies, productivity tools',
    useCase: 'AI tool marketing, tech reviews'
  },
  {
    id: 'ai-3',
    category: 'AI & Automation',
    categoryIcon: '🤖',
    prompt: 'Automated warehouse with robotic arms sorting packages, smart logistics, futuristic fulfillment center, orange and blue lighting',
    style: 'digital_art',
    salesScore: 88,
    trending: true,
    keywords: ['automation', 'robotics', 'warehouse', 'logistics', 'industry 4.0'],
    targetAudience: 'Logistics companies, industrial tech',
    useCase: 'Supply chain articles, automation marketing'
  },

  // Diversity & Inclusion
  {
    id: 'diversity-1',
    category: 'Diversity & Inclusion',
    categoryIcon: '🌍',
    prompt: 'Diverse group of colleagues celebrating success together in modern office, multicultural team, inclusive workplace, happy expressions',
    style: 'photorealistic',
    salesScore: 95,
    trending: true,
    keywords: ['diversity', 'inclusion', 'multicultural', 'teamwork', 'corporate'],
    targetAudience: 'HR departments, DEI initiatives, corporate training',
    useCase: 'Annual reports, recruitment pages, training materials'
  },
  {
    id: 'diversity-2',
    category: 'Diversity & Inclusion',
    categoryIcon: '🌍',
    prompt: 'Accessible workplace with employee using wheelchair, adaptive technology, inclusive design, bright modern office',
    style: 'photorealistic',
    salesScore: 86,
    trending: true,
    keywords: ['accessibility', 'disability', 'inclusive', 'workplace', 'adaptive'],
    targetAudience: 'Accessibility advocates, HR departments',
    useCase: 'Accessibility guidelines, inclusive workplace articles'
  },

  // Sustainability & Green
  {
    id: 'green-1',
    category: 'Sustainability',
    categoryIcon: '🌱',
    prompt: 'Hands holding earth globe with green leaves, environmental protection concept, sustainability, eco-friendly, nature conservation',
    style: 'photorealistic',
    salesScore: 92,
    trending: true,
    keywords: ['sustainability', 'earth', 'environment', 'green', 'eco'],
    targetAudience: 'Environmental organizations, green brands',
    useCase: 'Earth Day campaigns, sustainability reports'
  },
  {
    id: 'green-2',
    category: 'Sustainability',
    categoryIcon: '🌱',
    prompt: 'Electric car charging at solar-powered station, green energy transportation, clean mobility, modern infrastructure',
    style: 'photorealistic',
    salesScore: 89,
    trending: true,
    keywords: ['electric vehicle', 'EV', 'solar', 'clean energy', 'transportation'],
    targetAudience: 'EV manufacturers, green energy companies',
    useCase: 'Automotive marketing, energy articles'
  },

  // Mental Health & Self-Care
  {
    id: 'mental-1',
    category: 'Mental Health',
    categoryIcon: '💚',
    prompt: 'Person journaling in cozy space with plants and warm lighting, self-care routine, mindfulness practice, peaceful morning',
    style: 'photorealistic',
    salesScore: 90,
    trending: true,
    keywords: ['self-care', 'journaling', 'mindfulness', 'mental health', 'wellness'],
    targetAudience: 'Wellness brands, therapy apps, self-help',
    useCase: 'Mental health campaigns, wellness blogs'
  },
  {
    id: 'mental-2',
    category: 'Mental Health',
    categoryIcon: '💚',
    prompt: 'Therapy session concept, two people having supportive conversation, comfortable office setting, mental health support',
    style: 'photorealistic',
    salesScore: 85,
    trending: true,
    keywords: ['therapy', 'counseling', 'mental health', 'support', 'conversation'],
    targetAudience: 'Therapists, mental health platforms',
    useCase: 'Therapy websites, mental health resources'
  },

  // Work-Life Balance
  {
    id: 'balance-1',
    category: 'Work-Life Balance',
    categoryIcon: '⚖️',
    prompt: 'Split image showing office work and family time, work-life balance concept, harmonious lifestyle, dual perspective',
    style: 'digital_art',
    salesScore: 88,
    trending: true,
    keywords: ['work-life balance', 'family', 'lifestyle', 'harmony', 'flexibility'],
    targetAudience: 'HR departments, lifestyle brands',
    useCase: 'Employee wellness programs, lifestyle blogs'
  },

  // Content Creation
  {
    id: 'content-1',
    category: 'Content Creation',
    categoryIcon: '📸',
    prompt: 'Content creator filming with professional camera setup, ring light, studio environment, influencer workspace, social media',
    style: 'photorealistic',
    salesScore: 87,
    trending: true,
    keywords: ['content creator', 'filming', 'camera', 'influencer', 'studio'],
    targetAudience: 'Creator economy platforms, media companies',
    useCase: 'Creator guides, media company websites'
  },

  // Cybersecurity
  {
    id: 'cyber-1',
    category: 'Cybersecurity',
    categoryIcon: '🔒',
    prompt: 'Digital lock with cybersecurity shield, data protection concept, encrypted network visualization, blue digital background',
    style: 'digital_art',
    salesScore: 91,
    trending: true,
    keywords: ['cybersecurity', 'data protection', 'privacy', 'encryption', 'security'],
    targetAudience: 'Security companies, IT departments',
    useCase: 'Security product pages, IT articles'
  },

  // Healthcare
  {
    id: 'healthcare-1',
    category: 'Healthcare',
    categoryIcon: '🏥',
    prompt: 'Modern telemedicine consultation, doctor on video call with patient, digital health, remote healthcare, clean interface',
    style: 'photorealistic',
    salesScore: 90,
    trending: true,
    keywords: ['telemedicine', 'healthcare', 'digital health', 'doctor', 'medical'],
    targetAudience: 'Health tech companies, hospitals',
    useCase: 'Telehealth platforms, medical websites'
  }
];

export function getRandomPrompts(count: number = 3): PromptTemplate[] {
  const shuffled = [...promptTemplates].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getPromptsByCategory(category: string): PromptTemplate[] {
  return promptTemplates.filter(p => p.category === category);
}

export function getTrendingPrompts(): PromptTemplate[] {
  return promptTemplates.filter(p => p.trending);
}

export function getHighScorePrompts(minScore: number = 90): PromptTemplate[] {
  return promptTemplates.filter(p => p.salesScore >= minScore).sort((a, b) => b.salesScore - a.salesScore);
}

export function getCategories(): { name: string; icon: string; count: number }[] {
  const categoryMap = new Map<string, { icon: string; count: number }>();
  
  promptTemplates.forEach(p => {
    const existing = categoryMap.get(p.category);
    if (existing) {
      existing.count++;
    } else {
      categoryMap.set(p.category, { icon: p.categoryIcon, count: 1 });
    }
  });

  return Array.from(categoryMap.entries()).map(([name, data]) => ({
    name,
    icon: data.icon,
    count: data.count
  }));
}

export function analyzePromptForSales(prompt: string): {
  score: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  insights: string[];
  suggestedImprovements: string[];
  matchingCategories: string[];
  estimatedDemand: 'Very High' | 'High' | 'Medium' | 'Low';
  bestSellingSeasons: string[];
  competitorAnalysis: string;
} {
  const lowerPrompt = prompt.toLowerCase();
  const insights: string[] = [];
  const suggestedImprovements: string[] = [];
  const matchingCategories: string[] = [];
  let score = 50; // Base score

  // Check for high-value keywords (most purchased on stock sites)
  const highValueKeywords = [
    'professional', 'modern', 'clean', 'minimalist', 'diverse',
    'business', 'technology', 'innovation', 'sustainable', 'eco-friendly',
    'luxury', 'premium', 'elegant', 'corporate', 'teamwork',
    'remote work', 'collaboration', 'digital', 'artificial intelligence',
    'people', 'team', 'success', 'growth', 'future'
  ];

  const foundHighValue = highValueKeywords.filter(kw => lowerPrompt.includes(kw));
  score += foundHighValue.length * 5;

  if (foundHighValue.length > 0) {
    insights.push(`✅ High-value keywords: ${foundHighValue.slice(0, 3).join(', ')}${foundHighValue.length > 3 ? ` +${foundHighValue.length - 3} more` : ''}`);
  }

  // Check for trending themes (2024-2025)
  const trendingThemes = {
    'ai': 'AI & Technology',
    'remote': 'Remote Work',
    'sustainable': 'Sustainability',
    'diversity': 'Diversity & Inclusion',
    'wellness': 'Health & Wellness',
    'crypto': 'Cryptocurrency',
    'metaverse': 'Metaverse/Web3',
    'hybrid': 'Hybrid Work',
    'mental health': 'Mental Health',
    'electric': 'Clean Energy'
  };
  
  const foundTrending = Object.entries(trendingThemes).filter(([key]) => lowerPrompt.includes(key));
  score += foundTrending.length * 8;

  if (foundTrending.length > 0) {
    insights.push(`🔥 Trending: ${foundTrending.map(([, label]) => label).join(', ')}`);
  }

  // Check for specific subjects (good for stock)
  const subjects = ['person', 'people', 'team', 'office', 'computer', 'phone', 'nature', 'city', 'food', 'home', 'hand', 'woman', 'man', 'child'];
  const foundSubjects = subjects.filter(s => lowerPrompt.includes(s));
  
  if (foundSubjects.length > 0) {
    insights.push(`📷 Clear subjects: ${foundSubjects.slice(0, 3).join(', ')}`);
    score += 10;
  } else {
    suggestedImprovements.push('💡 Add specific subjects (people, objects, settings)');
  }

  // Check for lighting/atmosphere
  const atmosphere = ['light', 'bright', 'soft', 'warm', 'dramatic', 'natural', 'golden hour', 'sunset', 'sunrise', 'ambient'];
  const foundAtmosphere = atmosphere.filter(a => lowerPrompt.includes(a));
  
  if (foundAtmosphere.length > 0) {
    insights.push(`✨ Good atmosphere: ${foundAtmosphere.join(', ')}`);
    score += 8;
  } else {
    suggestedImprovements.push('💡 Add lighting details (bright, warm, natural light)');
  }

  // Check for commercial appeal
  const commercial = ['concept', 'abstract', 'background', 'template', 'banner', 'header', 'wallpaper', 'mockup'];
  const foundCommercial = commercial.filter(c => lowerPrompt.includes(c));
  
  if (foundCommercial.length > 0) {
    insights.push(`💼 Commercial use: ${foundCommercial.join(', ')}`);
    score += 7;
  }

  // Check for emotions/expressions (sells well)
  const emotions = ['happy', 'smiling', 'confident', 'focused', 'creative', 'inspired', 'relaxed', 'excited'];
  const foundEmotions = emotions.filter(e => lowerPrompt.includes(e));
  
  if (foundEmotions.length > 0) {
    insights.push(`😊 Emotional appeal: ${foundEmotions.join(', ')}`);
    score += 6;
  }

  // Match categories
  promptTemplates.forEach(template => {
    const templateKeywords = template.keywords.map(k => k.toLowerCase());
    const matches = templateKeywords.filter(kw => lowerPrompt.includes(kw));
    if (matches.length >= 2 && !matchingCategories.includes(template.category)) {
      matchingCategories.push(template.category);
    }
  });

  if (matchingCategories.length > 0) {
    insights.push(`📂 Categories: ${matchingCategories.slice(0, 3).join(', ')}`);
    score += 10;
  }

  // Length check
  const wordCount = prompt.split(' ').length;
  if (wordCount < 10) {
    suggestedImprovements.push('💡 Add more words (aim for 15-30 words)');
  } else if (wordCount > 50) {
    suggestedImprovements.push('💡 Consider shortening for better results');
  } else {
    score += 5;
    insights.push('📏 Good length');
  }

  // Cap score at 100
  score = Math.min(100, Math.max(0, score));

  // Calculate grade
  let grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  if (score >= 95) grade = 'A+';
  else if (score >= 85) grade = 'A';
  else if (score >= 70) grade = 'B';
  else if (score >= 55) grade = 'C';
  else grade = 'D';

  // Estimate demand
  let estimatedDemand: 'Very High' | 'High' | 'Medium' | 'Low';
  if (score >= 90) estimatedDemand = 'Very High';
  else if (score >= 75) estimatedDemand = 'High';
  else if (score >= 60) estimatedDemand = 'Medium';
  else estimatedDemand = 'Low';

  // Best selling seasons
  const bestSellingSeasons: string[] = [];
  if (lowerPrompt.includes('christmas') || lowerPrompt.includes('holiday') || lowerPrompt.includes('winter')) {
    bestSellingSeasons.push('Q4 (Holiday Season)');
  }
  if (lowerPrompt.includes('summer') || lowerPrompt.includes('beach') || lowerPrompt.includes('vacation')) {
    bestSellingSeasons.push('Q2-Q3 (Summer)');
  }
  if (lowerPrompt.includes('business') || lowerPrompt.includes('corporate') || lowerPrompt.includes('meeting')) {
    bestSellingSeasons.push('Year-round (Evergreen)');
  }
  if (lowerPrompt.includes('school') || lowerPrompt.includes('education') || lowerPrompt.includes('student')) {
    bestSellingSeasons.push('Q3 (Back to School)');
  }
  if (lowerPrompt.includes('valentine') || lowerPrompt.includes('love') || lowerPrompt.includes('couple')) {
    bestSellingSeasons.push('Q1 (Valentine\'s)');
  }
  if (bestSellingSeasons.length === 0) {
    bestSellingSeasons.push('Year-round (Evergreen)');
  }

  // Competitor analysis
  let competitorAnalysis = '';
  if (score >= 85) {
    competitorAnalysis = 'High demand, moderate competition. Focus on unique angles.';
  } else if (score >= 70) {
    competitorAnalysis = 'Good demand, consider adding niche details to stand out.';
  } else if (score >= 55) {
    competitorAnalysis = 'Moderate competition. Add trending elements for better visibility.';
  } else {
    competitorAnalysis = 'Low competition but also lower demand. Consider refining prompt.';
  }

  return { 
    score, 
    grade, 
    insights, 
    suggestedImprovements, 
    matchingCategories, 
    estimatedDemand, 
    bestSellingSeasons, 
    competitorAnalysis 
  };
}
