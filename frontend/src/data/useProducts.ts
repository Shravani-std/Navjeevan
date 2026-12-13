import { useEffect, useState } from "react";
import { products as staticProducts, type Product, type ProductCategory } from "./content";
import { API_BASE_URL, assetUrl } from "./config";

type ApiProduct = {
  _id: string;
  name: string;
  category: ProductCategory;
  pack: string;
  blurb: string;
  price: number;
  stock: number;
  image: string;
};

const iconFor: Record<string, string> = {
  Milk: "Milk",
  Ghee: "Droplet",
  Paneer: "Square",
  "Curd & Shrikhand": "CircleDot",
  Buttermilk: "GlassWater",
  Lassi: "GlassWater",
  Rabadi: "GlassWater",
  Other: "Soup",
};

// Products from the admin database (with price and stock).
// Falls back to the static list in content.ts while loading, if the API is down,
// or if no products have been added in the admin yet.
export function useProducts(): Product[] {
  const [products, setProducts] = useState<Product[]>(staticProducts);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/public/products`)
      .then((r) => r.json())
      .then((d: { products?: ApiProduct[] }) => {
        if (!d.products || d.products.length === 0) return;
        setProducts(
          d.products.map((p) => ({
            id: p._id,
            name: p.name,
            category: p.category,
            pack: p.pack,
            blurb: p.blurb,
            icon: iconFor[p.category] || "Milk",
            link: p.image ? assetUrl(p.image) : undefined,
            price: p.price,
            stock: p.stock,
          }))
        );
      })
      .catch(() => {});
  }, []);

  return products;
}
