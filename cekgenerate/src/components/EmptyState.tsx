import { ImageIcon, Sparkles, Wand2 } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
          <ImageIcon className="w-10 h-10 text-gray-400" />
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-black flex items-center justify-center animate-bounce">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <div className="absolute -bottom-1 -left-2 w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
          <Wand2 className="w-3 h-3 text-gray-600" />
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        No images generated yet
      </h3>
      
      <p className="text-gray-500 max-w-md mb-6">
        Enter a prompt above, select your preferred style and resolution, then click Generate to create stunning AI images.
      </p>
      
      <div className="flex flex-wrap justify-center gap-3 text-sm">
        <span className="px-3 py-1.5 bg-gray-100 rounded-full text-gray-600">
          ✨ AI-Powered
        </span>
        <span className="px-3 py-1.5 bg-gray-100 rounded-full text-gray-600">
          🎨 Multiple Styles
        </span>
        <span className="px-3 py-1.5 bg-gray-100 rounded-full text-gray-600">
          📐 All Resolutions
        </span>
      </div>
    </div>
  );
}
