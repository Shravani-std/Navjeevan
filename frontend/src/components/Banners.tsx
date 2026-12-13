import { useEffect, useState } from "react";
import { useSiteContent } from "../data/useSiteContent";
import { assetUrl } from "../data/config";

// Banner images managed in the admin panel (Website Content > Banners).
// Renders nothing until the admin adds at least one banner.
export default function Banners() {
  const { banners } = useSiteContent();
  const list = banners ?? [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (list.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % list.length), 5000);
    return () => clearInterval(t);
  }, [list.length]);

  if (list.length === 0) return null;
  const current = list[Math.min(index, list.length - 1)];

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-4 pb-2" aria-label="Featured banners">
      <div
        className="relative aspect-[16/7] overflow-hidden rounded-3xl border border-royal/10"
        style={{ backgroundColor: "var(--color-cream-deep)" }}
      >
        <img src={assetUrl(current.image)} alt={current.label || "Banner"} className="h-full w-full object-cover" />
        {current.label && (
          <div
            className="absolute inset-x-0 bottom-0 px-6 pb-5 pt-12 font-display text-lg font-semibold text-white sm:text-2xl"
            style={{ background: "linear-gradient(to top, rgba(15,36,64,0.8), transparent)" }}
          >
            {current.label}
          </div>
        )}
        {list.length > 1 && (
          <div className="absolute bottom-3 right-4 flex gap-1.5">
            {list.map((_, i) => (
              <button
                key={i}
                aria-label={`Show banner ${i + 1}`}
                onClick={() => setIndex(i)}
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: i === index ? "var(--color-ghee)" : "rgba(255,255,255,0.6)" }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
