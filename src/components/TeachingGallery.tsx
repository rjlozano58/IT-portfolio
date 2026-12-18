import React, { useCallback, useEffect, useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from './ui/dialog';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { teachingData } from '../data/teachingData';

const TeachingGallery = () => {
  const { title, intro, highlights, photos } = teachingData;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const showPrev = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const showNext = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i + 1) % photos.length));
  }, [photos.length]);

  // Arrow keys move between photos while the viewer is open
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, showPrev, showNext]);

  if (photos.length === 0) return null;
  const current = openIndex !== null ? photos[openIndex] : null;

  return (
    <section className="relative z-10 bg-background/95 px-4 py-24 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-4xl font-bold tracking-tight">{title}</h2>
        <p className="mx-auto mb-6 max-w-2xl text-center text-muted-foreground">{intro}</p>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {highlights.map((item) => (
            <Badge key={item} variant="secondary" className="text-sm">
              {item}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group relative overflow-hidden rounded-lg border bg-card text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`Open photo: ${photo.caption}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2 p-3">
                {photo.tag && <Badge variant="outline">{photo.tag}</Badge>}
                <p className="text-sm text-muted-foreground">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent className="max-w-4xl p-4">
          {current && (
            <div className="space-y-3">
              <div className="relative">
                <img
                  src={current.src}
                  alt={current.alt}
                  className="max-h-[75vh] w-full rounded-md object-contain"
                />
                {photos.length > 1 && (
                  <>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 shadow-lg hover:bg-background"
                      onClick={showPrev}
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 shadow-lg hover:bg-background"
                      onClick={showNext}
                      aria-label="Next photo"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>
              <DialogTitle className="text-base font-semibold">{current.caption}</DialogTitle>
              <DialogDescription>
                {current.tag ? `${current.tag} · ` : ''}
                {openIndex! + 1} of {photos.length}
              </DialogDescription>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default TeachingGallery;