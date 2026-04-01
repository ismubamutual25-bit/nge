import { useState } from 'react';
import { cn } from '../utils/cn';
import { STYLE_PRESETS } from '../types';
import { Sparkles, Wand2, Lightbulb, X, Zap, Check, AlertCircle } from 'lucide-react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  detectedStyle?: string | null;
  detectedConfidence?: number;
  disabled?: boolean;
}

const SUGGESTIONS = [
  'A serene mountain landscape at sunset with dramatic clouds',
  'Futuristic cityscape with flying cars and neon lights',
  'Cute corgi puppy wearing a superhero costume',
  'Elegant coffee cup on a marble table with steam rising',
  'Magical forest with glowing mushrooms and fireflies',
  'Modern minimalist office space with large windows',
  'Anime character with flowing hair in cherry blossom garden',
  'Oil painting of a classical portrait in Renaissance style',
  '3D render of a futuristic sports car with chrome finish',
  'Watercolor painting of a peaceful lakeside scene',
];

export function PromptInput({ 
  value, 
  onChange, 
  detectedStyle, 
  detectedConfidence = 0,
  disabled 
}: PromptInputProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSuggestionClick = (suggestion: string) => {
    onChange(suggestion);
    setShowSuggestions(false);
  };

  const clearPrompt = () => {
    onChange('');
  };

  const getStyleInfo = (styleId: string) => {
    return STYLE_PRESETS.find(s => s.id === styleId);
  };

  const hasDetection = detectedStyle && detectedConfidence >= 40;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <Wand2 className="w-4 h-4" />
          Text Prompt
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSuggestions(!showSuggestions)}
            className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1 transition-colors"
          >
            <Lightbulb className="w-3 h-3" />
            {showSuggestions ? 'Hide ideas' : 'Need ideas?'}
          </button>
          {value && (
            <button
              type="button"
              onClick={clearPrompt}
              className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors"
            >
              <X className="w-3 h-3" />
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder="Describe the image you want to create... Be specific about subjects, colors, lighting, and mood."
          className={cn(
            "w-full min-h-[120px] p-4 rounded-xl border-2 resize-none transition-all duration-200",
            "placeholder:text-gray-400 text-gray-900",
            "focus:border-black focus:ring-0 focus:outline-none",
            disabled && "opacity-50 cursor-not-allowed bg-gray-50"
          )}
        />
        
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gray-300" />
          <span className="text-xs text-gray-400">
            {value.length} chars
          </span>
        </div>
      </div>

      {/* Style Detection Result */}
      {value.length > 10 && (
        <div className={cn(
          "p-4 rounded-xl border-2 transition-all duration-300 animate-fade-in",
          hasDetection 
            ? "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200" 
            : "bg-gray-50 border-gray-200"
        )}>
          <div className="flex items-start gap-3">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
              hasDetection 
                ? "bg-green-500 text-white" 
                : "bg-gray-200 text-gray-500"
            )}>
              {hasDetection ? (
                <Zap className="w-4 h-4" />
              ) : (
                <AlertCircle className="w-4 h-4" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              {hasDetection ? (
                <>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-green-800">
                      Style Detected!
                    </span>
                    <span className="text-xs px-2 py-0.5 bg-green-200 text-green-700 rounded-full font-medium">
                      {detectedConfidence}% confidence
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">
                      {getStyleInfo(detectedStyle)?.icon}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {getStyleInfo(detectedStyle)?.name}
                    </span>
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <p className="text-xs text-gray-500">
                    Style auto-selected based on your prompt keywords
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    No specific style detected
                  </p>
                  <p className="text-xs text-gray-500">
                    Add keywords like "photo", "anime", "3D render", "oil painting" to auto-detect style
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Suggestions */}
      {showSuggestions && (
        <div className="animate-fade-in bg-gray-50 rounded-xl p-4 border border-gray-200">
          <p className="text-xs font-medium text-gray-500 mb-3">Try these prompts:</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full text-gray-600 hover:border-gray-400 hover:bg-gray-50 transition-colors text-left"
              >
                {suggestion.length > 40 ? suggestion.slice(0, 40) + '...' : suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
