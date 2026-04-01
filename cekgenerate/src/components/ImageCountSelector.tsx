import { cn } from '../utils/cn';
import { ImageIcon, Images } from 'lucide-react';

interface ImageCountSelectorProps {
  value: number;
  onChange: (count: number) => void;
  disabled?: boolean;
  max?: number;
}

export function ImageCountSelector({ 
  value, 
  onChange, 
  disabled,
  max = 10 
}: ImageCountSelectorProps) {
  const options = [1, 2, 4, 6, 8, 10].filter(n => n <= max);

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-700">
        Number of Images
      </label>
      
      <div className="flex flex-wrap gap-2">
        {options.map((count) => (
          <button
            key={count}
            onClick={() => onChange(count)}
            disabled={disabled}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 font-medium text-sm transition-all duration-200",
              "hover:border-gray-300",
              value === count
                ? "border-black bg-black text-white"
                : "border-gray-200 bg-white text-gray-700",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            {count === 1 ? (
              <ImageIcon className="w-4 h-4" />
            ) : (
              <Images className="w-4 h-4" />
            )}
            {count}
          </button>
        ))}
      </div>
      
      <input
        type="range"
        min="1"
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        disabled={disabled}
        className={cn(
          "w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer",
          "accent-black",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      />
      
      <div className="flex justify-between text-xs text-gray-400">
        <span>1 image</span>
        <span>{max} images max</span>
      </div>
    </div>
  );
}
