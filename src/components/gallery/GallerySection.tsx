import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { eventsApi } from "@/api/events";
import { ChevronLeft, ChevronRight, Image as ImageIcon, Loader2, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

/** Every gallery photo in one grid, newest event first. Click a photo to see it large. */
export function GallerySection() {
  const { data: events, isLoading } = useQuery({
    queryKey: ["events"],
    queryFn: eventsApi.getAll,
  });
  const [open, setOpen] = useState<number | null>(null);

  const images = useMemo(() => {
    const list = Array.isArray(events) ? [...events] : [];
    list.sort((a, b) => String(b.date ?? b.createdAt ?? "").localeCompare(String(a.date ?? a.createdAt ?? "")));
    return list
      .flatMap((event) => (event.images || []).map((img) => ({ ...img, eventName: event.name })))
      // Photos in a category the team has switched off stay hidden.
      .filter((img) => img.category?.isActive !== false);
  }, [events]);

  if (isLoading) {
    return (
      <div id="gallery" className="flex justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <section id="gallery" className="bg-muted/30 py-24">
        <div className="container px-4 text-center md:px-6">
          <ImageIcon className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-lg text-muted-foreground">Check back soon for session photos.</p>
        </div>
      </section>
    );
  }

  const current = open !== null ? images[open] : null;
  const step = (by: number) =>
    setOpen((i) => (i === null ? i : (i + by + images.length) % images.length));

  return (
    <section id="gallery" className="bg-background px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-[1280px] columns-2 gap-3 md:columns-3 lg:columns-4">
        {images.map((img, index) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setOpen(index)}
            className="group mb-3 block w-full overflow-hidden rounded-xl bg-muted break-inside-avoid"
            aria-label={`Open photo from ${img.eventName}`}
          >
            <img
              src={img.url}
              alt={`Photo from ${img.eventName}`}
              loading="lazy"
              className="w-full transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <Dialog open={current !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-5xl border-0 bg-black p-0 [&>button]:hidden">
          <DialogTitle className="sr-only">{current ? `Photo from ${current.eventName}` : "Photo"}</DialogTitle>
          {current && (
            <div className="relative">
              <img src={current.url} alt={`Photo from ${current.eventName}`} className="max-h-[85vh] w-full object-contain" />
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white">
                <X className="h-5 w-5" />
              </button>
              {images.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white">
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white">
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
