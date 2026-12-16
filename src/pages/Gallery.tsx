import MainLayout from "@/components/layouts/MainLayout";
import { GallerySection } from "@/components/gallery/GallerySection";

const Gallery = () => {
  return (
    <MainLayout>
      <section className="bg-[#F7F6F3] px-6 py-12 dark:bg-[#0F0F10] md:py-16">
        <div className="mx-auto max-w-[1280px]">
          <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary">
            Gallery
          </span>
          <h1 className="mt-3 text-[clamp(32px,4.5vw,52px)] font-extrabold leading-tight text-foreground">
            Moments from our classes and events
          </h1>
        </div>
      </section>
      <GallerySection />
    </MainLayout>
  );
};

export default Gallery;
