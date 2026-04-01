import { Loader2, Sparkles } from 'lucide-react';

interface ProgressBarProps {
  progress: number;
  isGenerating: boolean;
  count: number;
}

export function ProgressBar({ progress, isGenerating, count }: ProgressBarProps) {
  if (!isGenerating) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-white animate-spin" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-500 animate-pulse" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Generating Images
              </p>
              <p className="text-sm text-gray-500">
                Creating {count} image{count > 1 ? 's' : ''} with AI...
              </p>
            </div>
          </div>
          <span className="text-2xl font-bold text-gray-900">
            {progress}%
          </span>
        </div>
        
        <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-gray-700 to-black rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse" />
          </div>
        </div>
        
        <div className="flex justify-between mt-2 text-xs text-gray-400">
          <span>Initializing...</span>
          <span>Processing AI model...</span>
          <span>Finalizing...</span>
        </div>
      </div>
    </div>
  );
}
