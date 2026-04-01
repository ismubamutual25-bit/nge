import { Sparkles, Info, Settings } from 'lucide-react';

interface HeaderProps {
  onOpenApiSettings?: () => void;
  hasApiKey?: boolean;
}

export function Header({ onOpenApiSettings, hasApiKey }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-xl border-b border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 tracking-tight">
                Pro Image Generator
              </h1>
              <p className="text-xs text-gray-500">AI-Powered Creative Tool</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* API Settings Button */}
            {onOpenApiSettings && (
              <button
                onClick={onOpenApiSettings}
                className="relative flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                title="API Settings"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">API Keys</span>
                {hasApiKey && (
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white" />
                )}
              </button>
            )}

            {/* About Button */}
            <button
              onClick={() => alert('Pro Image Generator v1.0\n\nFeatures:\n• Multiple resolutions (1:1, 16:9, 9:16, 21:9, 4:3, 3:4)\n• 8 Style presets\n• Batch generation (1-10 images)\n• Demo & API modes\n• Export to PNG\n• Auto style detection\n• Random prompt generator\n\nPerfect for Adobe Stock!')}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="About"
            >
              <Info className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
