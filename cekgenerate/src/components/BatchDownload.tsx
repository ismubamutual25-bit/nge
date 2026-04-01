import { useState } from 'react';
import { Download, Archive, FileImage, X } from 'lucide-react';
import { GeneratedImage } from '../types';

interface BatchDownloadProps {
  images: GeneratedImage[];
  onClear: () => void;
}

export function BatchDownload({ images, onClear }: BatchDownloadProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDownloadAll = async () => {
    if (images.length === 0) return;
    
    setIsDownloading(true);
    
    // Download each image with delay to prevent browser blocking
    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      try {
        const response = await fetch(img.url);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `image-${img.id}-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        // Small delay between downloads
        await new Promise(resolve => setTimeout(resolve, 300));
      } catch (err) {
        console.error('Download failed:', err);
      }
    }
    
    setIsDownloading(false);
    setShowConfirm(false);
  };

  if (images.length === 0) return null;

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
        <FileImage className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-medium text-gray-700">
          {images.length} image{images.length > 1 ? 's' : ''}
        </span>
      </div>

      {!showConfirm ? (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowConfirm(true)}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg font-medium text-sm hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            <Archive className="w-4 h-4" />
            Download All
          </button>
          
          <button
            onClick={onClear}
            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Clear all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 animate-fade-in">
          <span className="text-sm text-gray-600">
            Download {images.length} images?
          </span>
          <button
            onClick={handleDownloadAll}
            disabled={isDownloading}
            className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded-lg font-medium text-sm hover:bg-green-700 transition-colors"
          >
            {isDownloading ? (
              <>
                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {images.length > 1 ? `1/${images.length}` : '...'}
              </>
            ) : (
              <>
                <Download className="w-3 h-3" />
                Yes
              </>
            )}
          </button>
          <button
            onClick={() => setShowConfirm(false)}
            disabled={isDownloading}
            className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 rounded-lg font-medium text-sm transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
