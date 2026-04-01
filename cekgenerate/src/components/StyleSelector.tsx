import { cn } from '../utils/cn';
import { STYLE_PRESETS } from '../types';
import { Check, Sparkles, Zap } from 'lucide-react';

interface StyleSelectorProps {
  selected: string;
  onSelect: (styleId: string) => void;
  detectedStyle?: string | null;
  confidence?: number;
}

export function StyleSelector({ selected, onSelect, detectedStyle, confidence }: StyleSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">
          Style Preset
        </label>
        <span className="text-xs text-gray-500 flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          {detectedStyle && confidence && confidence >= 40
            ? `Auto-detected (${confidence}%)`
            : 'Enhances your prompt'}
        </span>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STYLE_PRESETS.map((style) => {
          const isSelected = selected === style.id;
          const isDetected = detectedStyle === style.id;
          
          return (
            <button
              key={style.id}
              onClick={() => onSelect(style.id)}
              className={cn(
                "relative group flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-200",
                "hover:border-gray-300 hover:shadow-md",
                isSelected && isDetected
                  ? "border-green-500 bg-green-50 shadow-md ring-2 ring-green-200"
                  : isSelected
                    ? "border-black bg-gray-50 shadow-sm"
                    : isDetected
                      ? "border-green-300 bg-green-50/50"
                      : "border-gray-200 bg-white"
              )}
            >
              {/* Selection indicator */}
              {isSelected && (
                <div className={cn(
                  "absolute top-2 right-2",
                  isDetected && "animate-pulse"
                )}>
                  <div className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center",
                    isDetected ? "bg-green-500" : "bg-black"
                  )}>
                    {isDetected ? (
                      <Zap className="w-3 h-3 text-white" />
                    ) : (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                </div>
              )}
              
              {/* Auto-detected badge */}
              {isDetected && !isSelected && (
                <div className="absolute top-2 right-2">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center animate-pulse">
                    <Zap className="w-3 h-3 text-white" />
                  </div>
                </div>
              )}
              
              <span className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">
                {style.icon}
              </span>
              
              <span className={cn(
                "text-sm font-semibold text-center",
                isDetected ? "text-green-800" : "text-gray-900"
              )}>
                {style.name}
              </span>
              
              <span className="mt-1 text-xs text-gray-500 text-center leading-tight">
                {style.description}
              </span>
              
              {isDetected && (
                <span className="mt-2 text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full font-medium">
                  Detected
                </span>
              )}
            </button>
          );
        })}
      </div>
      
      {detectedStyle && confidence && confidence >= 40 && (
        <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
          <Zap className="w-3 h-3" />
          Style auto-selected based on your prompt. Click to change.
        </p>
      )}
    </div>
  );
}
