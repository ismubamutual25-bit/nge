import { useState, useCallback, useEffect } from 'react';
import { Wand2, AlertCircle, Sparkles, Shuffle } from 'lucide-react';
import { cn } from './utils/cn';
import { useImageGenerator } from './hooks/useImageGenerator';
import { detectStyleFromPrompt } from './utils/styleDetector';
import RandomPromptGenerator from './components/RandomPromptGenerator';
import ApiSettings, { ApiKeys } from './components/ApiSettings';
import {
  Header,
  ResolutionSelector,
  StyleSelector,
  PromptInput,
  ImageCountSelector,
  ModeSelector,
  GeneratedImageCard,
  ProgressBar,
  EmptyState,
  BatchDownload,
} from './components';
import { AspectRatio, GenerationMode } from './types';

const DEFAULT_API_KEYS: ApiKeys = {
  openai: '',
  stability: '',
  leonardo: '',
  replicate: '',
  custom: { baseUrl: '', apiKey: '', modelName: '' },
};

function App() {
  // Form State
  const [prompt, setPrompt] = useState('');
  const [selectedRatio, setSelectedRatio] = useState<AspectRatio>('1:1');
  const [selectedStyle, setSelectedStyle] = useState('realistic');
  const [imageCount, setImageCount] = useState(1);
  const [mode, setMode] = useState<GenerationMode>('mock');
  const [error, setError] = useState<string | null>(null);
  const [detectedStyleId, setDetectedStyleId] = useState<string | null>(null);
  const [detectedConfidence, setDetectedConfidence] = useState<number>(0);
  const [showRandomPrompt, setShowRandomPrompt] = useState(false);
  
  // API Settings State
  const [showApiSettings, setShowApiSettings] = useState(false);
  const [apiKeys, setApiKeys] = useState<ApiKeys>(DEFAULT_API_KEYS);

  // Load API keys from localStorage on mount
  useEffect(() => {
    const savedKeys = localStorage.getItem('pro-image-gen-api-keys');
    if (savedKeys) {
      try {
        setApiKeys(JSON.parse(savedKeys));
      } catch {
        // ignore parse errors
      }
    }
  }, []);

  const hasApiKey = Object.values(apiKeys).some(v => {
    if (typeof v === 'string') return v.length > 0;
    return v.apiKey.length > 0;
  });

  const {
    isGenerating,
    generatedImages,
    progress,
    generateImages,
    clearHistory,
    removeImage,
  } = useImageGenerator();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt to generate images');
      return;
    }

    if (mode === 'api' && !hasApiKey) {
      setError('Please configure your API key first. Click "Configure API Keys" to set up.');
      setShowApiSettings(true);
      return;
    }

    setError(null);

    try {
      await generateImages({
        prompt: prompt.trim(),
        styleId: selectedStyle,
        resolution: selectedRatio,
        count: imageCount,
        mode,
        apiKey: mode === 'api' ? apiKeys : undefined,
      });
    } catch (err) {
      setError('Failed to generate images. Please try again.');
    }
  };

  const handlePromptChange = useCallback((newPrompt: string) => {
    setPrompt(newPrompt);
    
    // Auto-detect style when prompt changes
    if (newPrompt.length > 10) {
      const result = detectStyleFromPrompt(newPrompt);
      setDetectedStyleId(result.detectedStyleId);
      setDetectedConfidence(result.confidence);
      
      // Auto-select style if confidence is high
      if (result.detectedStyleId && result.confidence >= 60) {
        setSelectedStyle(result.detectedStyleId);
      }
    } else {
      setDetectedStyleId(null);
      setDetectedConfidence(0);
    }
  }, []);

  const handleStyleSelect = useCallback((styleId: string) => {
    setSelectedStyle(styleId);
    setDetectedStyleId(styleId);
  }, []);

  const handleRandomPromptSelect = useCallback((newPrompt: string, style: string) => {
    setPrompt(newPrompt);
    setSelectedStyle(style);
    setDetectedStyleId(style);
    setDetectedConfidence(90); // High confidence for curated prompts
  }, []);

  const handleApiKeysSave = useCallback((keys: ApiKeys) => {
    setApiKeys(keys);
  }, []);

  const isFormValid = prompt.trim().length > 0;

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Header 
        onOpenApiSettings={() => setShowApiSettings(true)} 
        hasApiKey={hasApiKey}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Create Stunning{' '}
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              AI Images
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Generate professional images in any resolution. Choose from multiple styles, 
            batch generate up to 10 images, and download instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Wand2 className="w-5 h-5" />
                Configuration
              </h3>

              <div className="space-y-6">
                {/* Mode Selection */}
                <ModeSelector 
                  mode={mode} 
                  onChange={setMode} 
                  onOpenApiSettings={() => setShowApiSettings(true)}
                  hasApiKey={hasApiKey}
                />

                {/* Random Prompt Button */}
                <button
                  onClick={() => setShowRandomPrompt(true)}
                  className="w-full py-3 px-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-dashed border-purple-200 rounded-xl text-purple-700 font-medium hover:from-purple-100 hover:to-pink-100 hover:border-purple-300 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Get Random High-Selling Prompt</span>
                  <Shuffle className="w-4 h-4 opacity-50" />
                </button>

                {/* Prompt Input */}
                <PromptInput
                  value={prompt}
                  onChange={handlePromptChange}
                  detectedStyle={detectedStyleId}
                  detectedConfidence={detectedConfidence}
                  disabled={isGenerating}
                />

                {/* Style Selection */}
                <StyleSelector
                  selected={selectedStyle}
                  onSelect={handleStyleSelect}
                  detectedStyle={detectedStyleId}
                  confidence={detectedConfidence}
                />

                {/* Resolution Selection */}
                <ResolutionSelector
                  selected={selectedRatio}
                  onSelect={setSelectedRatio}
                />

                {/* Image Count */}
                <ImageCountSelector
                  value={imageCount}
                  onChange={setImageCount}
                  disabled={isGenerating}
                />

                {/* Error Message */}
                {error && (
                  <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg animate-fade-in">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                )}

                {/* Generate Button */}
                <button
                  onClick={handleGenerate}
                  disabled={!isFormValid || isGenerating}
                  className={cn(
                    "w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200",
                    "flex items-center justify-center gap-3",
                    isFormValid && !isGenerating
                      ? "bg-black text-white hover:bg-gray-800 hover:shadow-lg hover:shadow-gray-900/20"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  )}
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-5 h-5" />
                      Generate {imageCount} Image{imageCount > 1 ? 's' : ''}
                    </>
                  )}
                </button>

                {/* Hint */}
                <p className="text-xs text-center text-gray-400">
                  {mode === 'mock' 
                    ? 'Demo mode uses placeholder images for testing'
                    : hasApiKey 
                      ? 'Connected! Images will be generated using real AI' 
                      : 'Click "Configure API Keys" to set up your API'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel - Results */}
          <div className="lg:col-span-7 xl:col-span-8">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Generated Images
                </h3>
                <p className="text-sm text-gray-500">
                  {generatedImages.length > 0 
                    ? `${generatedImages.length} image${generatedImages.length > 1 ? 's' : ''} created`
                    : 'Your creations will appear here'
                  }
                </p>
              </div>

              {generatedImages.length > 0 && (
                <BatchDownload 
                  images={generatedImages} 
                  onClear={clearHistory}
                />
              )}
            </div>

            {/* Images Grid */}
            {generatedImages.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {generatedImages.map((image, index) => (
                  <GeneratedImageCard
                    key={image.id}
                    image={image}
                    onRemove={removeImage}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
                <EmptyState />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Progress Bar */}
      <ProgressBar 
        progress={progress} 
        isGenerating={isGenerating}
        count={imageCount}
      />

      {/* Random Prompt Generator Modal */}
      <RandomPromptGenerator
        onSelectPrompt={handleRandomPromptSelect}
        isOpen={showRandomPrompt}
        onClose={() => setShowRandomPrompt(false)}
      />

      {/* API Settings Modal */}
      <ApiSettings
        isOpen={showApiSettings}
        onClose={() => setShowApiSettings(false)}
        onSave={handleApiKeysSave}
        currentKeys={apiKeys}
      />

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              Pro Image Generator - Ready for Adobe Stock
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <span>6 Resolutions</span>
              <span>•</span>
              <span>8 Style Presets</span>
              <span>•</span>
              <span>Batch Export</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
