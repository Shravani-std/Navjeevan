import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import { productFilters, type ProductCategory } from "../data/content";
import { useProducts } from "../data/useProducts";

type FilterValue = "All Products" | ProductCategory;

export default function Products() {
  const products = useProducts();
  const [searchParams] = useSearchParams();
  const [active, setActive] = useState<FilterValue>("All Products");

  useEffect(() => {
    const fromUrl = searchParams.get("category");
    if (fromUrl && (productFilters as string[]).includes(fromUrl)) {
      setActive(fromUrl as FilterValue);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    if (active === "All Products") return products;
    return products.filter((p) => p.category === active);
  }, [active, products]);

  return (
    <>
      <section style={{ backgroundColor: "var(--color-royal)" }} className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <p className="font-mr text-[var(--color-ghee-light)] text-sm mb-2">उत्पादने</p>
          <h1 className="font-display text-white text-4xl sm:text-5xl font-semibold tracking-tight">
            Our Products
          </h1>
          <p className="text-white/75 mt-4 max-w-xl leading-relaxed">
            Traditional dairy, made fresh every day   from milk and ghee to shrikhand and basundi.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Browse by category"
          title="Find what's on today's collection round"
        />

        <div className="mt-10 flex flex-wrap justify-center gap-3" role="group" aria-label="Filter products by category">
          {productFilters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className="px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors"
              style={
                active === f
                  ? { backgroundColor: "var(--color-royal)", color: "white", borderColor: "var(--color-royal)" }
                  : { backgroundColor: "white", color: "var(--color-ink-soft)", borderColor: "rgba(26,54,93,0.15)" }
              }
            >
              {f}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center text-ink-soft">
            No products in this category yet   check back soon.
          </div>
        )}
      </section>
    </>
  );
}
