import { useState, type FormEvent } from "react";
import { userApi } from "../api";
import { useUserAuth, type User } from "../UserAuth";
import { btnLeaf, btnRoyal, field, label, panel } from "../ui";

export default function Profile() {
  const { user, updateUser } = useUserAuth();

  const [form, setForm] = useState({
    name: user?.name ?? "",
    mobile: user?.mobile ?? "",
    address: user?.address ?? "",
  });
  const [profileMsg, setProfileMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function saveProfile(e: FormEvent) {
    e.preventDefault();
    try {
      const r = await userApi<{ user: User }>("/api/user/me", { method: "PUT", body: form });
      updateUser(r.user);
      setProfileMsg({ ok: true, text: "Profile updated" });
    } catch (err) {
      setProfileMsg({ ok: false, text: err instanceof Error ? err.message : "Could not save" });
    }
  }

  async function changePassword(e: FormEvent) {
    e.preventDefault();
    try {
      await userApi("/api/user/password", { method: "POST", body: pw });
      setPw({ currentPassword: "", newPassword: "" });
      setPwMsg({ ok: true, text: "Password changed" });
    } catch (err) {
      setPwMsg({ ok: false, text: err instanceof Error ? err.message : "Could not change password" });
    }
  }

  const msgCls = (ok: boolean) => (ok ? "text-sm text-emerald-700" : "text-sm text-red-600");

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form onSubmit={saveProfile} className={`${panel} space-y-4`}>
        <h2 className="font-display text-xl font-semibold text-[var(--color-royal)]">My details</h2>
        <div>
          <label className={label} htmlFor="p-email">Email</label>
          <input id="p-email" className={field} value={user?.email ?? ""} disabled />
        </div>
        <div>
          <label className={label} htmlFor="p-name">Full name</label>
          <input id="p-name" required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className={label} htmlFor="p-mobile">Mobile number</label>
          <input id="p-mobile" required pattern="[0-9]{10}" className={field} value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
        </div>
        <div>
          <label className={label} htmlFor="p-address">Delivery address</label>
          <textarea id="p-address" rows={3} className={field} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
        {profileMsg && <p className={msgCls(profileMsg.ok)}>{profileMsg.text}</p>}
        <button className={btnLeaf}>Save changes</button>
      </form>

      <form onSubmit={changePassword} className={`${panel} h-fit space-y-4`}>
        <h2 className="font-display text-xl font-semibold text-[var(--color-royal)]">Change password</h2>
        <div>
          <label className={label} htmlFor="p-current">Current password</label>
          <input id="p-current" type="password" required autoComplete="current-password" className={field}
            value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} />
        </div>
        <div>
          <label className={label} htmlFor="p-new">New password</label>
          <input id="p-new" type="password" required minLength={8} autoComplete="new-password" className={field}
            value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} />
        </div>
        {pwMsg && <p className={msgCls(pwMsg.ok)}>{pwMsg.text}</p>}
        <button className={btnRoyal}>Update password</button>
      </form>
    </div>
  );
}
