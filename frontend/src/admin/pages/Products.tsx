import { useEffect, useState, type FormEvent } from "react";
import { api, assetUrl } from "../api";
import { btnDanger, btnGhost, btnPrimary, card, inputCls, money, td, th } from "../ui";

const CATEGORIES = ["Milk", "Ghee", "Curd & Shrikhand", "Buttermilk", "Paneer", "Lassi", "Rabadi", "Other"];

type Product = {
  _id: string;
  name: string;
  category: string;
  pack: string;
  blurb: string;
  price: number;
  stock: number;
  image: string;
  isActive: boolean;
};

const emptyForm = {
  name: "",
  category: CATEGORIES[0],
  pack: "",
  blurb: "",
  price: "0",
  stock: "0",
  isActive: true,
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    const r = await api<{ products: Product[] }>("/api/admin/products");
    setProducts(r.products);
  }

  useEffect(() => {
    api<{ products: Product[] }>("/api/admin/products")
      .then((r) => setProducts(r.products))
      .catch((e: Error) => setError(e.message));
  }, []);

  function startNew() {
    setForm(emptyForm);
    setFile(null);
    setError("");
    setEditing("new");
  }

  function startEdit(p: Product) {
    setForm({
      name: p.name,
      category: p.category,
      pack: p.pack,
      blurb: p.blurb,
      price: String(p.price),
      stock: String(p.stock),
      isActive: p.isActive,
    });
    setFile(null);
    setError("");
    setEditing(p._id);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
      if (file) fd.append("image", file);
      if (editing === "new") await api("/api/admin/products", { method: "POST", body: fd });
      else await api(`/api/admin/products/${editing}`, { method: "PUT", body: fd });
      setEditing(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove(p: Product) {
    if (!window.confirm(`Delete "${p.name}"?`)) return;
    try {
      await api(`/api/admin/products/${p._id}`, { method: "DELETE" });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  const field = (key: "name" | "category" | "pack" | "blurb" | "price" | "stock") => ({
    value: form[key],
    onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-[var(--color-royal)]">Products</h1>
        <button className={btnPrimary} onClick={startNew}>+ Add Product</button>
      </div>
      <p className="text-sm text-[var(--color-ink-soft)]">
        Visible products appear on the website. Customers can order a product only when it has a price above ₹0 and
        stock; each order reduces the stock automatically.
      </p>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {editing && (
        <form onSubmit={submit} className={`${card} grid sm:grid-cols-2 gap-4`}>
          <h2 className="sm:col-span-2 font-semibold">{editing === "new" ? "Add Product" : "Edit Product"}</h2>
          <label className="text-sm">Name
            <input className={inputCls} required {...field("name")} />
          </label>
          <label className="text-sm">Category
            <select className={inputCls} {...field("category")}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="text-sm">Pack size
            <input className={inputCls} placeholder="500ml / 1 Litre" {...field("pack")} />
          </label>
          <label className="text-sm">Price (₹)
            <input className={inputCls} type="number" min="0" step="0.01" {...field("price")} />
          </label>
          <label className="text-sm">Stock
            <input className={inputCls} type="number" min="0" {...field("stock")} />
          </label>
          <label className="text-sm">Image
            <input
              className={inputCls}
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <label className="text-sm sm:col-span-2">Description
            <textarea className={inputCls} rows={3} {...field("blurb")} />
          </label>
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            />
            Show on the website
          </label>
          <div className="sm:col-span-2 flex gap-3">
            <button className={btnPrimary} disabled={saving}>{saving ? "Saving…" : "Save"}</button>
            <button type="button" className={btnGhost} onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className={`${card} overflow-x-auto`}>
        <table className="w-full">
          <thead>
            <tr>
              <th className={th}>Image</th>
              <th className={th}>Name</th>
              <th className={th}>Category</th>
              <th className={th}>Price</th>
              <th className={th}>Stock</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t border-black/5">
                <td className={td}>
                  {p.image ? (
                    <img src={assetUrl(p.image)} alt="" className="h-12 w-12 rounded object-cover" />
                  ) : (
                    "—"
                  )}
                </td>
                <td className={td}>
                  {p.name}
                  {!p.isActive && (
                    <span className="ml-2 rounded-full bg-gray-200 px-2 py-0.5 text-xs">Hidden</span>
                  )}
                  <div className="text-xs text-[var(--color-ink-soft)]">{p.pack}</div>
                </td>
                <td className={td}>{p.category}</td>
                <td className={td}>{money(p.price)}</td>
                <td className={td}>
                  <span className={p.stock === 0 ? "font-semibold text-red-600" : p.stock <= 5 ? "font-semibold text-amber-700" : ""}>
                    {p.stock}
                  </span>
                </td>
                <td className={`${td} whitespace-nowrap space-x-2`}>
                  <button className={btnGhost} onClick={() => startEdit(p)}>Edit</button>
                  <button className={btnDanger} onClick={() => remove(p)}>Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr><td className={td} colSpan={6}>No products yet. Click “Add Product”.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
