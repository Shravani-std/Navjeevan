import { Router, Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import rateLimit from "express-rate-limit";
import { isValidObjectId } from "mongoose";
import Customer from "../models/Customer";
import Product from "../models/Product";
import Order from "../models/Order";
import Enquiry from "../models/Enquiry";
import { requireUser, signToken } from "../middleware/auth";
import { restockOrderItems } from "../utils/stock";

const router = Router();

const h =
  (fn: (req: Request, res: Response) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) =>
    fn(req, res).catch(next);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, error: "Too many attempts. Please try again in 15 minutes." },
});

class CartError extends Error {}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE = /^[0-9]{10}$/;

type UserDoc = {
  _id: unknown;
  name: string;
  email?: string | null;
  mobile: string;
  address?: string | null;
};
const publicUser = (u: UserDoc) => ({
  _id: String(u._id),
  name: u.name,
  email: u.email ?? "",
  mobile: u.mobile,
  address: u.address ?? "",
});

/* ---------- Signup / login (public) ---------- */
router.post(
  "/register",
  limiter,
  h(async (req, res) => {
    const b = req.body as Record<string, unknown>;
    const name = str(b.name);
    const email = str(b.email).toLowerCase();
    const mobile = str(b.mobile);
    const address = str(b.address);
    const password = typeof b.password === "string" ? b.password : "";

    if (name.length < 2) return res.status(400).json({ success: false, error: "Please enter your name" });
    if (!EMAIL.test(email)) return res.status(400).json({ success: false, error: "Please enter a valid email" });
    if (!MOBILE.test(mobile)) return res.status(400).json({ success: false, error: "Mobile number must be 10 digits" });
    if (password.length < 8) return res.status(400).json({ success: false, error: "Password must be at least 8 characters" });

    if (await Customer.findOne({ $or: [{ email }, { mobile }] })) {
      return res
        .status(409)
        .json({ success: false, error: "An account with this email or mobile already exists. Please log in." });
    }

    const user = await Customer.create({
      name,
      email,
      mobile,
      address,
      passwordHash: await bcrypt.hash(password, 12),
    });

    res.status(201).json({ success: true, token: signToken(user._id.toString(), "user"), user: publicUser(user) });
  })
);

router.post(
  "/login",
  limiter,
  h(async (req, res) => {
    const email = str((req.body as Record<string, unknown>).email).toLowerCase();
    const password = typeof (req.body as Record<string, unknown>).password === "string"
      ? ((req.body as Record<string, unknown>).password as string)
      : "";

    const user = await Customer.findOne({ email }).select("+passwordHash");
    const ok = user?.passwordHash ? await bcrypt.compare(password, user.passwordHash) : false;
    if (!user || !ok) {
      return res.status(401).json({ success: false, error: "Invalid email or password" });
    }

    res.json({ success: true, token: signToken(user._id.toString(), "user"), user: publicUser(user) });
  })
);

/* ---------- Everything below needs a logged-in user ---------- */
router.use(requireUser);

router.get("/me", (_req, res) => {
  res.json({ success: true, user: publicUser(res.locals.user) });
});

router.put(
  "/me",
  h(async (req, res) => {
    const user = res.locals.user;
    const b = req.body as Record<string, unknown>;
    const name = str(b.name);
    const mobile = str(b.mobile);

    if (name.length < 2) return res.status(400).json({ success: false, error: "Please enter your name" });
    if (!MOBILE.test(mobile)) return res.status(400).json({ success: false, error: "Mobile number must be 10 digits" });
    if (await Customer.findOne({ mobile, _id: { $ne: user._id } })) {
      return res.status(409).json({ success: false, error: "That mobile number is used by another account" });
    }

    user.name = name;
    user.mobile = mobile;
    user.address = str(b.address);
    await user.save();
    res.json({ success: true, user: publicUser(user) });
  })
);

router.post(
  "/password",
  h(async (req, res) => {
    const { currentPassword, newPassword } = req.body as { currentPassword?: unknown; newPassword?: unknown };
    if (typeof currentPassword !== "string" || typeof newPassword !== "string" || newPassword.length < 8) {
      return res.status(400).json({ success: false, error: "New password must be at least 8 characters" });
    }
    const user = await Customer.findById(res.locals.userId).select("+passwordHash");
    if (!user || !user.passwordHash || !(await bcrypt.compare(currentPassword, user.passwordHash))) {
      return res.status(400).json({ success: false, error: "Current password is incorrect" });
    }
    user.passwordHash = await bcrypt.hash(newPassword, 12);
    await user.save();
    res.json({ success: true });
  })
);

/* ---------- Orders ---------- */
router.get(
  "/orders",
  h(async (_req, res) => {
    const orders = await Order.find({ customer: res.locals.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  })
);

router.post(
  "/orders",
  h(async (req, res) => {
    const user = res.locals.user;
    const { items, address, note } = req.body as { items?: unknown; address?: unknown; note?: unknown };

    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({ success: false, error: "Your cart is empty" });
    }
    const deliveryAddress = str(address) || user.address || "";
    if (deliveryAddress.length < 5) {
      return res.status(400).json({ success: false, error: "Please enter your delivery address" });
    }

    // merge duplicate products and validate quantities
    const wanted = new Map<string, number>();
    for (const raw of items as { productId?: unknown; quantity?: unknown }[]) {
      const id = String(raw?.productId ?? "");
      const qty = Math.floor(Number(raw?.quantity));
      if (!isValidObjectId(id) || !(qty >= 1 && qty <= 100)) {
        return res.status(400).json({ success: false, error: "Invalid item in your cart" });
      }
      wanted.set(id, (wanted.get(id) || 0) + qty);
    }

    // Reserve stock atomically; undo everything if any line fails
    const reserved: { id: string; qty: number }[] = [];
    let order;
    try {
      const lines = [];
      let total = 0;
      for (const [id, qty] of wanted) {
        const p = await Product.findOneAndUpdate(
          { _id: id, isActive: true, price: { $gt: 0 }, stock: { $gte: qty } },
          { $inc: { stock: -qty } },
          { new: true }
        );
        if (!p) {
          const cur = await Product.findById(id);
          if (!cur || !cur.isActive || !(cur.price > 0)) {
            throw new CartError("A product in your cart is no longer available.");
          }
          throw new CartError(
            cur.stock > 0 ? `Only ${cur.stock} of "${cur.name}" left in stock.` : `"${cur.name}" is out of stock.`
          );
        }
        reserved.push({ id, qty });
        total += p.price * qty;
        lines.push({ product: p._id, name: p.name, quantity: qty, price: p.price });
      }

      order = await Order.create({
        customer: user._id,
        items: lines,
        total,
        address: deliveryAddress,
        note: str(note).slice(0, 500),
      });
    } catch (err) {
      for (const r of reserved) await Product.updateOne({ _id: r.id }, { $inc: { stock: r.qty } });
      if (err instanceof CartError) return res.status(409).json({ success: false, error: err.message });
      throw err;
    }

    if (!user.address) {
      user.address = deliveryAddress;
      await user.save();
    }
    res.status(201).json({ success: true, order });
  })
);

router.post(
  "/orders/:id/cancel",
  h(async (req, res) => {
    if (!isValidObjectId(req.params.id)) return res.status(404).json({ success: false, error: "Order not found" });
    // atomic: only a Pending order of this user can be cancelled (and restocked once)
    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, customer: res.locals.user._id, status: "Pending" },
      { status: "Cancelled" },
      { new: true }
    );
    if (!order) {
      return res.status(400).json({ success: false, error: "Only pending orders can be cancelled" });
    }
    await restockOrderItems(order.items);
    res.json({ success: true, order });
  })
);

/* ---------- Enquiries I sent while logged in ---------- */
router.get(
  "/enquiries",
  h(async (_req, res) => {
    const enquiries = await Enquiry.find({ user: res.locals.user._id })
      .sort({ createdAt: -1 })
      .select("-notes"); // internal admin notes stay private
    res.json({ success: true, enquiries });
  })
);

export default router;
