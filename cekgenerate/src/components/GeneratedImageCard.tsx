import { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { cn } from '../utils/cn';
import { GeneratedImage, STYLE_PRESETS, RESOLUTIONS } from '../types';
import { Download, X, ZoomIn, Calendar, Hash, Palette } from 'lucide-react';

interface GeneratedImageCardProps {
  image: GeneratedImage;
  onRemove?: (id: string) => void;
  index?: number;
}

export function GeneratedImageCard({ image, onRemove, index }: GeneratedImageCardProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const style = STYLE_PRESETS.find(s => s.id === image.styleId);
  const resolution = RESOLUTIONS.find(r => r.ratio === image.resolution);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, { quality: 0.95 });
      const link = document.createElement('a');
      link.download = `generated-image-${image.id}-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Download failed:', err);
      // Fallback: open image in new tab
      window.open(image.url, '_blank');
    } finally {
      setIsDownloading(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <>
      <div
        ref={cardRef}
        className={cn(
          "group relative bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm",
          "hover:shadow-lg transition-all duration-300 animate-fade-in"
        )}
        style={{ animationDelay: `${(index || 0) * 100}ms` }}
      >
        {/* Image Container */}
        <div className={cn(
          "relative overflow-hidden bg-gray-100",
          image.resolution === '1:1' && "aspect-square",
          image.resolution === '16:9' && "aspect-video",
          image.resolution === '9:16' && "aspect-[9/16]",
          image.resolution === '21:9' && "aspect-[21/9]",
          image.resolution === '4:3' && "aspect-[4/3]",
          image.resolution === '3:4' && "aspect-[3/4]",
        )}>
          {isLoading && (
            <div className="absolute inset-0 animate-shimmer" />
          )}
          
          <img
            src={image.url}
            alt={image.prompt}
            onLoad={() => setIsLoading(false)}
            className={cn(
              "w-full h-full object-cover transition-transform duration-500",
              "group-hover:scale-105",
              isLoading && "opacity-0"
            )}
          />

          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <button
                onClick={() => setIsZoomed(true)}
                className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-gray-700 hover:bg-white transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-gray-700 hover:bg-white transition-colors font-medium text-sm"
                >
                  <Download className={cn("w-4 h-4", isDownloading && "animate-bounce")} />
                  {isDownloading ? 'Saving...' : 'Download'}
                </button>
              </div>
            </div>
          </div>

          {/* Top Actions */}
          {onRemove && (
            <button
              onClick={() => onRemove(image.id)}
              className="absolute top-3 right-3 p-2 bg-black/50 backdrop-blur-sm rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Resolution Badge */}
          <div className="absolute top-3 left-3 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-md text-white text-xs font-medium">
            {resolution?.ratio}
          </div>
        </div>

        {/* Info Section */}
        <div className="p-4 space-y-3">
          <p className="text-sm text-gray-700 line-clamp-2 leading-relaxed">
            {image.prompt}
          </p>
          
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
            {style && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-md">
                <Palette className="w-3 h-3" />
                {style.name}
              </span>
            )}
            
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-md">
              <Calendar className="w-3 h-3" />
              {formatDate(image.createdAt)}
            </span>
            
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-md">
              <Hash className="w-3 h-3" />
              {image.seed.toString().slice(-6)}
            </span>
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {isZoomed && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <div className="relative max-w-5xl max-h-[90vh]">
            <img
              src={image.url}
              alt={image.prompt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute -top-12 right-0 p-2 text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
              <p className="text-white text-sm">{image.prompt}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
