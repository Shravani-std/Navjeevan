import { useMemo, useState } from "react";
import { ImageOff } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useSiteContent } from "../data/useSiteContent";
import { assetUrl } from "../data/config";

import PlantExtImg_1 from "../data/PlantExterior1.jpeg";
import PlantExtImg_2 from "../data/PlantExterior2.jpeg";
import PlantExtImg_3 from "../data/PlantExterior3.jpeg";
import ProcessingImg_1 from "../data/ProcessingFloor1.jpeg";
import ProcessingImg_2 from "../data/ProcessingFloor2.jpeg";
import PlantImg from "../data/Testing.jpeg";

import FarmerImg_1 from "../data/FarmAct_1.jpeg";
import FarmerImg_2 from "../data/FarmAct_2jpeg.jpeg";
import FarmerImg_3 from "../data/FarmAct_3.jpeg";
import FarmerImg_4 from "../data/FarmAct_4.jpeg";

import EventsImg from "../data/Event&Programs.jpeg";

import Product_1 from "../data/Aamrakhand.jpeg";
import Product_2 from "../data/Basundi.jpeg";
import Product_3 from "../data/BuffaloMilk.jpeg";
import Product_4 from "../data/Curd.jpeg";
import Product_5 from "../data/DryfruitsShreekhand.jpeg";
import Product_6 from "../data/Panner.jpeg";
import Product_7 from "../data/PremiumCowMilk.jpeg";
import Product_8 from "../data/PureBuffaloGhee.jpeg";
import Product_9 from "../data/Shrikhand.jpeg";

interface GalleryImage {
  src: string;
  alt: string;
}

// Category -> images. Rename the keys below if you'd like different tab labels;
// everything else (tabs, filtering, grid) derives from this object automatically.
const GALLERY: Record<string, GalleryImage[]> = {
  "Plant & Facility": [
    { src: PlantExtImg_1, alt: "Navjeevan plant exterior" },
    { src: PlantExtImg_2, alt: "Navjeevan plant exterior" },
    { src: PlantExtImg_3, alt: "Navjeevan plant exterior" },
    { src: ProcessingImg_1, alt: "Processing floor" },
    { src: ProcessingImg_2, alt: "Processing floor" },
    { src: PlantImg, alt: "Quality testing lab" },
  ],
  "Farmer Activities": [
    { src: FarmerImg_1, alt: "Farmer activity" },
    { src: FarmerImg_2, alt: "Farmer activity" },
    { src: FarmerImg_3, alt: "Farmer activity" },
    { src: FarmerImg_4, alt: "Farmer activity" },
  ],
  "Events & Programs": [{ src: EventsImg, alt: "Events and programs" }],
  Products: [
    { src: Product_1, alt: "Aamrakhand" },
    { src: Product_2, alt: "Basundi" },
    { src: Product_3, alt: "Buffalo Milk" },
    { src: Product_4, alt: "Curd" },
    { src: Product_5, alt: "Dryfruits Shrikhand" },
    { src: Product_6, alt: "Paneer" },
    { src: Product_7, alt: "Premium Cow Milk" },
    { src: Product_8, alt: "Pure Buffalo Ghee" },
    { src: Product_9, alt: "Shrikhand" },
  ],
};

const CATEGORIES = Object.keys(GALLERY);

export default function Gallery() {
  const content = useSiteContent();

  // built-in photos + photos uploaded in the admin panel (Website Content > Gallery)
  const gallery = useMemo(() => {
    const merged: Record<string, GalleryImage[]> = {};
    for (const [key, list] of Object.entries(GALLERY)) merged[key] = [...list];
    for (const item of content.gallery ?? []) {
      (merged[item.label] ??= []).push({ src: assetUrl(item.image), alt: item.label });
    }
    return merged;
  }, [content.gallery]);
  const categories = Object.keys(gallery);

  const [active, setActive] = useState<string>(CATEGORIES[0]);
  const [brokenSrcs, setBrokenSrcs] = useState<Set<string>>(new Set());

  const images = gallery[active] ?? [];

  return (
    <>
      <section style={{ backgroundColor: "var(--color-royal)" }} className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <p className="font-mr text-[var(--color-ghee-light)] text-sm mb-2">गॅलरी</p>
          <h1 className="font-display text-white text-4xl sm:text-5xl font-semibold tracking-tight">
            Gallery
          </h1>
          <p className="text-white/75 mt-4 max-w-xl leading-relaxed">
            A glimpse into our plant, our farmers, and the moments that make Navjeevan what it is.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <SectionHeading eyebrow="Browse" title="Photo categories" />

        <div className="mt-10 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Gallery categories">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className="px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors"
              style={
                active === cat
                  ? { backgroundColor: "var(--color-royal)", color: "white", borderColor: "var(--color-royal)" }
                  : { backgroundColor: "white", color: "var(--color-ink-soft)", borderColor: "rgba(26,54,93,0.15)" }
              }
            >
              {cat}
              <span className="ml-1.5 text-xs opacity-60">({gallery[cat].length})</span>
            </button>
          ))}
        </div>

        {images.length > 0 ? (
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img, i) => {
              const key = `${active}-${i}`;
              const isBroken = brokenSrcs.has(img.src);

              return (
                <div
                  key={key}
                  className="group relative aspect-square rounded-2xl overflow-hidden border border-royal/10 bg-cream-deep"
                >
                  {isBroken ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                      <ImageOff size={24} className="text-royal/25" />
                      <span className="text-[11px] text-ink-soft/50 text-center px-3">{img.alt}</span>
                    </div>
                  ) : (
                    <>
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={() =>
                          setBrokenSrcs((prev) => new Set(prev).add(img.src))
                        }
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 px-3 py-2 text-[11px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{
                          background: "linear-gradient(to top, rgba(26,54,93,0.75), transparent)",
                        }}
                      >
                        {img.alt}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="mt-12 text-center text-sm text-ink-soft/60">
            Photography for this category is being curated and will be added soon.
          </p>
        )}
      </section>
    </>
  );
}