import { cn } from '../utils/cn';
import { GenerationMode } from '../types';
import { Cpu, Cloud, AlertCircle, Check, Settings } from 'lucide-react';

interface ModeSelectorProps {
  mode: GenerationMode;
  onChange: (mode: GenerationMode) => void;
  onOpenApiSettings: () => void;
  hasApiKey: boolean;
}

export function ModeSelector({ mode, onChange, onOpenApiSettings, hasApiKey }: ModeSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-700">
        Generation Mode
      </label>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Mock Mode */}
        <button
          onClick={() => onChange('mock')}
          className={cn(
            "relative flex items-start gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left",
            "hover:border-gray-300",
            mode === 'mock'
              ? "border-green-500 bg-green-50/30"
              : "border-gray-200 bg-white"
          )}
        >
          {mode === 'mock' && (
            <div className="absolute top-3 right-3">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            </div>
          )}
          
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
            mode === 'mock' ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500"
          )}>
            <Cpu className="w-6 h-6" />
          </div>
          
          <div className="flex-1 pr-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-gray-900">Demo Mode</span>
              <span className="px-2 py-0.5 text-[10px] font-medium bg-green-100 text-green-700 rounded-full">
                FREE
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Uses placeholder images. No API key required. Perfect for testing and demonstrations.
            </p>
          </div>
        </button>

        {/* API Mode */}
        <button
          onClick={() => onChange('api')}
          className={cn(
            "relative flex items-start gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left",
            "hover:border-gray-300",
            mode === 'api'
              ? "border-blue-500 bg-blue-50/30"
              : "border-gray-200 bg-white"
          )}
        >
          {mode === 'api' && (
            <div className="absolute top-3 right-3">
              <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            </div>
          )}
          
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
            mode === 'api' ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500"
          )}>
            <Cloud className="w-6 h-6" />
          </div>
          
          <div className="flex-1 pr-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-gray-900">AI API Mode</span>
              <span className="px-2 py-0.5 text-[10px] font-medium bg-blue-100 text-blue-700 rounded-full">
                PRO
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Connect to OpenAI, Stability AI, or Leonardo. Generate real AI images.
            </p>
          </div>
        </button>
      </div>

      {/* API Key Status & Configuration */}
      {mode === 'api' && (
        <div className="space-y-3">
          {hasApiKey ? (
            <div className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-green-700 font-medium">
                  API key configured and ready!
                </p>
                <p className="text-xs text-green-600 mt-0.5">
                  Your images will be generated using real AI models.
                </p>
              </div>
              <button
                onClick={onOpenApiSettings}
                className="p-1.5 hover:bg-green-100 rounded-md transition-colors text-green-600"
                title="Change API settings"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-amber-700 font-medium">
                  No API key configured yet
                </p>
                <p className="text-xs text-amber-600 mt-0.5">
                  Click the button below to add your API key and start generating real images.
                </p>
              </div>
            </div>
          )}

          <button
            onClick={onOpenApiSettings}
            className={cn(
              "w-full py-2.5 px-4 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2",
              hasApiKey
                ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                : "bg-blue-600 text-white hover:bg-blue-700"
            )}
          >
            <Settings className="w-4 h-4" />
            {hasApiKey ? 'Manage API Keys' : 'Configure API Keys'}
          </button>
        </div>
      )}
    </div>
  );
}
