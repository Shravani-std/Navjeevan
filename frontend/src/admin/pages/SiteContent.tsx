import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { api, assetUrl } from "../api";
import { btnDanger, btnPrimary, card, inputCls } from "../ui";

type ImageItem = { image: string; label: string };
type Content = {
  homepage: { heroTitle: string; heroSubtitle: string };
  about: { text: string };
  contact: { phone: string; email: string; address: string };
  banners: ImageItem[];
  gallery: ImageItem[];
};

const emptyContent: Content = {
  homepage: { heroTitle: "", heroSubtitle: "" },
  about: { text: "" },
  contact: { phone: "", email: "", address: "" },
  banners: [],
  gallery: [],
};

const GALLERY_CATEGORIES = ["Plant & Facility", "Farmer Activities", "Events & Programs", "Products"];

function ImageList({
  items,
  onChange,
  options,
}: {
  items: ImageItem[];
  onChange: (items: ImageItem[]) => void;
  options?: string[]; // if given, label is a dropdown (gallery category)
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function add(file: File) {
    setBusy(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.append("image", file);
      const r = await api<{ url: string }>("/api/admin/upload", { method: "POST", body: fd });
      onChange([...items, { image: r.url, label: options ? options[0] : "" }]);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  function update(i: number, label: string) {
    onChange(items.map((it, idx) => (idx === i ? { ...it, label } : it)));
  }

  return (
    <div className="space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((it, i) => (
          <div key={it.image + i} className="flex gap-3 rounded-lg border border-black/10 p-2">
            <img src={assetUrl(it.image)} alt="" className="h-20 w-20 rounded object-cover" />
            <div className="flex-1 space-y-2">
              {options ? (
                <select className={inputCls} value={it.label} onChange={(e) => update(i, e.target.value)}>
                  {options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input
                  className={inputCls}
                  placeholder="Caption"
                  value={it.label}
                  onChange={(e) => update(i, e.target.value)}
                />
              )}
              <button className={btnDanger} onClick={() => onChange(items.filter((_, idx) => idx !== i))}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <input
        type="file"
        accept="image/*"
        disabled={busy}
        className={inputCls}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void add(f);
          e.target.value = "";
        }}
      />
      {busy && <p className="text-sm">Uploading…</p>}
      {err && <p className="text-sm text-red-600">{err}</p>}
    </div>
  );
}

function Section({ title, onSave, children }: { title: string; onSave: () => void; children: ReactNode }) {
  return (
    <div className={`${card} space-y-3`}>
      <h2 className="font-semibold">{title}</h2>
      {children}
      <button className={btnPrimary} onClick={onSave}>Save {title}</button>
    </div>
  );
}

export default function SiteContent() {
  const [content, setContent] = useState<Content>(emptyContent);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api<{ content: Partial<Content> }>("/api/admin/content")
      .then((r) =>
        setContent({
          homepage: { ...emptyContent.homepage, ...r.content.homepage },
          about: { ...emptyContent.about, ...r.content.about },
          contact: { ...emptyContent.contact, ...r.content.contact },
          banners: r.content.banners ?? [],
          gallery: r.content.gallery ?? [],
        })
      )
      .catch((e: Error) => setMessage(e.message));
  }, []);

  function set<K extends keyof Content>(key: K, value: Content[K]) {
    setContent((c) => ({ ...c, [key]: value }));
  }

  async function save(key: keyof Content) {
    try {
      await api(`/api/admin/content/${key}`, { method: "PUT", body: { data: content[key] } });
      setMessage(`Saved ${key}`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Save failed");
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-semibold text-[var(--color-royal)]">Website Content</h1>
      {message && <p className="text-sm text-[var(--color-leaf-dark)]">{message}</p>}

      <Section title="Homepage" onSave={() => save("homepage")}>
        <input
          className={inputCls}
          placeholder="Hero title"
          value={content.homepage.heroTitle}
          onChange={(e) => set("homepage", { ...content.homepage, heroTitle: e.target.value })}
        />
        <textarea
          className={inputCls}
          rows={2}
          placeholder="Hero subtitle"
          value={content.homepage.heroSubtitle}
          onChange={(e) => set("homepage", { ...content.homepage, heroSubtitle: e.target.value })}
        />
      </Section>

      <Section title="About" onSave={() => save("about")}>
        <textarea
          className={inputCls}
          rows={6}
          placeholder="About Us text"
          value={content.about.text}
          onChange={(e) => set("about", { text: e.target.value })}
        />
      </Section>

      <Section title="Contact" onSave={() => save("contact")}>
        <input
          className={inputCls}
          placeholder="Phone"
          value={content.contact.phone}
          onChange={(e) => set("contact", { ...content.contact, phone: e.target.value })}
        />
        <input
          className={inputCls}
          placeholder="Email"
          value={content.contact.email}
          onChange={(e) => set("contact", { ...content.contact, email: e.target.value })}
        />
        <textarea
          className={inputCls}
          rows={3}
          placeholder="Address"
          value={content.contact.address}
          onChange={(e) => set("contact", { ...content.contact, address: e.target.value })}
        />
      </Section>

      <Section title="Banners" onSave={() => save("banners")}>
        <ImageList items={content.banners} onChange={(v) => set("banners", v)} />
      </Section>

      <Section title="Gallery" onSave={() => save("gallery")}>
        <ImageList items={content.gallery} onChange={(v) => set("gallery", v)} options={GALLERY_CATEGORIES} />
      </Section>
    </div>
  );
}
