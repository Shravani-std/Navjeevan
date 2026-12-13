import { useEffect, useState } from "react";
import { API_BASE_URL } from "./config";
import { site } from "./content";

type ImageItem = { image: string; label: string };

// Everything the admin can edit under "Website Content"
export type SiteContentData = {
  homepage?: { heroTitle?: string; heroSubtitle?: string };
  about?: { text?: string };
  contact?: { phone?: string; email?: string; address?: string };
  banners?: ImageItem[];
  gallery?: ImageItem[];
};

let cache: Promise<SiteContentData> | null = null;

function load(): Promise<SiteContentData> {
  if (!cache) {
    cache = fetch(`${API_BASE_URL}/api/public/content`)
      .then((r) => r.json())
      .then((d: { content?: SiteContentData }) => d.content ?? {})
      .catch(() => ({}));
  }
  return cache;
}

export function useSiteContent(): SiteContentData {
  const [content, setContent] = useState<SiteContentData>({});
  useEffect(() => {
    let alive = true;
    load().then((c) => {
      if (alive) setContent(c);
    });
    return () => {
      alive = false;
    };
  }, []);
  return content;
}

// Phone / email / address: the admin's values win, otherwise the built-in ones are used
export function useContactInfo() {
  const { contact } = useSiteContent();
  const lines = (contact?.address ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  return {
    phone: contact?.phone?.trim() || site.phone,
    email: contact?.email?.trim() || site.email,
    address: lines.length > 0 ? lines : site.address,
  };
}
