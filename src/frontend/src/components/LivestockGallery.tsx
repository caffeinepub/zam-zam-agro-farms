import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ImageOff } from 'lucide-react';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { GalleryImage } from '@/content/livestockGalleries';

interface LivestockGalleryProps {
  images: GalleryImage[];
  title: string;
}

export function LivestockGallery({ images, title }: LivestockGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  const handleImageError = (index: number) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }));
  };

  const handleThumbnailClick = (index: number) => {
    setSelectedIndex(index);
  };

  const handleMainImageClick = () => {
    if (!imageErrors[selectedIndex]) {
      setLightboxOpen(true);
    }
  };

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const selectedImage = images[selectedIndex];

  return (
    <div className="space-y-4">
      {/* Main Preview */}
      <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden">
        {imageErrors[selectedIndex] ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground">
            <ImageOff className="h-12 w-12 mb-2" />
            <p className="text-sm">Image unavailable</p>
          </div>
        ) : (
          <button
            onClick={handleMainImageClick}
            className="w-full h-full cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg"
            aria-label={`View ${selectedImage.alt} in full size`}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-full object-cover transition-transform hover:scale-105"
              onError={() => handleImageError(selectedIndex)}
            />
          </button>
        )}
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => handleThumbnailClick(index)}
            className={`relative aspect-[4/3] rounded-md overflow-hidden border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
              selectedIndex === index
                ? 'border-primary ring-2 ring-primary ring-offset-2'
                : 'border-transparent hover:border-primary/50'
            }`}
            aria-label={`Select ${image.alt}`}
            aria-pressed={selectedIndex === index}
          >
            {imageErrors[index] ? (
              <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground">
                <ImageOff className="h-6 w-6" />
              </div>
            ) : (
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                onError={() => handleImageError(index)}
              />
            )}
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none">
          <div className="relative w-full h-full flex items-center justify-center p-4">
            {/* Close Button */}
            <DialogClose asChild>
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-50 text-white hover:bg-white/20"
                aria-label="Close lightbox"
              >
                <X className="h-6 w-6" />
              </Button>
            </DialogClose>

            {/* Previous Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            {/* Main Image */}
            <div className="max-w-full max-h-full flex items-center justify-center">
              {imageErrors[selectedIndex] ? (
                <div className="flex flex-col items-center justify-center text-white">
                  <ImageOff className="h-16 w-16 mb-4" />
                  <p>Image unavailable</p>
                </div>
              ) : (
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-[85vh] object-contain"
                  onError={() => handleImageError(selectedIndex)}
                />
              )}
            </div>

            {/* Next Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
              aria-label="Next image"
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 bg-black/60 text-white px-4 py-2 rounded-full text-sm">
              {selectedIndex + 1} / {images.length}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
