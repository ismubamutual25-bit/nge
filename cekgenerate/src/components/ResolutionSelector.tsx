import { cn } from '../utils/cn';
import { RESOLUTIONS, AspectRatio } from '../types';
import { Check, Monitor, Smartphone, Square, Tv, Image as ImageIcon } from 'lucide-react';

interface ResolutionSelectorProps {
  selected: AspectRatio;
  onSelect: (ratio: AspectRatio) => void;
}

const getIcon = (ratio: AspectRatio) => {
  switch (ratio) {
    case '1:1': return <Square className="w-4 h-4" />;
    case '16:9': return <Monitor className="w-4 h-4" />;
    case '9:16': return <Smartphone className="w-4 h-4" />;
    case '21:9': return <Tv className="w-4 h-4" />;
    default: return <ImageIcon className="w-4 h-4" />;
  }
};

export function ResolutionSelector({ selected, onSelect }: ResolutionSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-700">
        Resolution & Aspect Ratio
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {RESOLUTIONS.map((res) => (
          <button
            key={res.ratio}
            onClick={() => onSelect(res.ratio)}
            className={cn(
              "relative flex flex-col items-start p-4 rounded-xl border-2 transition-all duration-200 text-left",
              "hover:border-gray-300 hover:bg-gray-50/50",
              selected === res.ratio
                ? "border-black bg-gray-50 shadow-sm"
                : "border-gray-200 bg-white"
            )}
          >
            {selected === res.ratio && (
              <div className="absolute top-3 right-3">
                <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              </div>
            )}
            
            <div className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors",
              selected === res.ratio ? "bg-black text-white" : "bg-gray-100 text-gray-600"
            )}>
              {getIcon(res.ratio)}
            </div>
            
            <div className="space-y-1">
              <span className="block text-sm font-semibold text-gray-900">
                {res.label}
              </span>
              <span className="block text-xs font-medium text-gray-500">
                {res.ratio}
              </span>
              <span className="block text-xs text-gray-400">
                {res.width} × {res.height}
              </span>
            </div>
            
            <span className="mt-2 text-[10px] text-gray-400 leading-tight">
              {res.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
