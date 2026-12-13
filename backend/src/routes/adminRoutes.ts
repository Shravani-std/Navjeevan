import { Router, Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import { isValidObjectId } from "mongoose";
import Product from "../models/Product";
import Order, { ORDER_STATUSES } from "../models/Order";
import Customer from "../models/Customer";
import Enquiry, { ENQUIRY_STATUSES } from "../models/Enquiry";
import SiteContent from "../models/SiteContent";
import Admin from "../models/Admin";
import { requireAdmin } from "../middleware/auth";
import { upload } from "../middleware/upload";
import { restockOrderItems } from "../utils/stock";

const router = Router();
router.use(requireAdmin); // every route below needs a valid ADMIN token

// Express 4 doesn't catch async errors by itself
const h =
  (fn: (req: Request, res: Response) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) =>
    fn(req, res).catch(next);

/* ---------------- 1. Dashboard ---------------- */
router.get(
  "/dashboard",
  h(async (_req, res) => {
    const [totalOrders, pendingOrders, totalProducts, totalCustomers, totalEnquiries, newEnquiries, recentOrders, lowStock] =
      await Promise.all([
        Order.countDocuments(),
        Order.countDocuments({ status: "Pending" }),
        Product.countDocuments(),
        Customer.countDocuments(),
        Enquiry.countDocuments(),
        Enquiry.countDocuments({ status: "New" }),
        Order.find().sort({ createdAt: -1 }).limit(5).populate("customer", "name mobile"),
        Product.find({ isActive: true, stock: { $lte: 5 } }).sort({ stock: 1 }).limit(5).select("name stock"),
      ]);

    const since = new Date();
    since.setMonth(since.getMonth() - 5);
    since.setDate(1);
    since.setHours(0, 0, 0, 0);

    const monthly = await Order.aggregate([
      { $match: { createdAt: { $gte: since }, status: { $ne: "Cancelled" } } },
      {
        $group: {
          _id: { y: { $year: "$createdAt" }, m: { $month: "$createdAt" } },
          revenue: { $sum: "$total" },
          orders: { $sum: 1 },
        },
      },
      { $sort: { "_id.y": 1, "_id.m": 1 } },
    ]);

    res.json({
      success: true,
      totals: { totalOrders, pendingOrders, totalProducts, totalCustomers, totalEnquiries, newEnquiries },
      recentOrders,
      lowStock,
      monthly: monthly.map((r) => ({
        label: `${r._id.y}-${String(r._id.m).padStart(2, "0")}`,
        revenue: r.revenue,
        orders: r.orders,
      })),
    });
  })
);

/* ---------------- 2. Products ---------------- */
function productFields(req: Request) {
  const b = req.body as Record<string, string>;
  const fields: Record<string, unknown> = {
    name: (b.name || "").trim(),
    category: b.category,
    pack: b.pack || "",
    blurb: b.blurb || "",
    price: Math.max(0, Number(b.price) || 0),
    stock: Math.max(0, Math.floor(Number(b.stock) || 0)),
    isActive: b.isActive !== "false",
  };
  if (req.file) fields.image = `/uploads/${req.file.filename}`;
  return fields;
}

router.get(
  "/products",
  h(async (_req, res) => {
    res.json({ success: true, products: await Product.find().sort({ createdAt: -1 }) });
  })
);

router.post(
  "/products",
  upload.single("image"),
  h(async (req, res) => {
    const fields = productFields(req);
    if (!fields.name || !fields.category) {
      return res.status(400).json({ success: false, error: "Name and category are required" });
    }
    res.status(201).json({ success: true, product: await Product.create(fields) });
  })
);

router.put(
  "/products/:id",
  upload.single("image"),
  h(async (req, res) => {
    const product = await Product.findByIdAndUpdate(req.params.id, productFields(req), { new: true });
    if (!product) return res.status(404).json({ success: false, error: "Product not found" });
    res.json({ success: true, product });
  })
);

router.delete(
  "/products/:id",
  h(async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  })
);

/* ---------------- 3. Orders ---------------- */
router.get(
  "/orders",
  h(async (_req, res) => {
    const orders = await Order.find().sort({ createdAt: -1 }).populate("customer", "name mobile email address");
    res.json({ success: true, orders });
  })
);

router.patch(
  "/orders/:id/status",
  h(async (req, res) => {
    const { status, dispatchNote } = req.body as { status?: string; dispatchNote?: unknown };
    if (!status || !(ORDER_STATUSES as readonly string[]).includes(status)) {
      return res.status(400).json({ success: false, error: "Invalid status" });
    }
    if (!isValidObjectId(req.params.id)) {
      return res.status(404).json({ success: false, error: "Order not found" });
    }

    const update: Record<string, unknown> = { status };
    if (status === "Out for Delivery") {
      update.dispatchedAt = new Date();
      if (typeof dispatchNote === "string") update.dispatchNote = dispatchNote.trim().slice(0, 300);
    }
    if (status === "Delivered") update.deliveredAt = new Date();

    // A cancelled order can't be changed again (its stock was already returned),
    // and a delivered order can't be cancelled (the goods are already with the customer).
    const filter: Record<string, unknown> = { _id: req.params.id, status: { $ne: "Cancelled" } };
    if (status === "Cancelled") filter.status = { $nin: ["Cancelled", "Delivered"] };

    const before = await Order.findOneAndUpdate(filter, update, { new: false });
    if (!before) {
      const current = await Order.findById(req.params.id).select("status");
      if (!current) return res.status(404).json({ success: false, error: "Order not found" });
      return res.status(400).json({
        success: false,
        error:
          current.status === "Cancelled"
            ? "A cancelled order can't be changed"
            : "A delivered order can't be cancelled",
      });
    }

    if (status === "Cancelled") await restockOrderItems(before.items);

    const order = await Order.findById(req.params.id).populate("customer", "name mobile email address");
    res.json({ success: true, status, order });
  })
);

/* ---------------- 4. Customers (registered users) ---------------- */
router.get(
  "/customers",
  h(async (_req, res) => {
    const [customers, stats] = await Promise.all([
      Customer.find().sort({ createdAt: -1 }),
      Order.aggregate([
        {
          $group: {
            _id: "$customer",
            orderCount: { $sum: 1 },
            totalSpent: { $sum: { $cond: [{ $ne: ["$status", "Cancelled"] }, "$total", 0] } },
          },
        },
      ]),
    ]);
    const byId = new Map(stats.map((s) => [String(s._id), s]));
    res.json({
      success: true,
      customers: customers.map((c) => ({
        ...c.toObject(),
        orderCount: byId.get(String(c._id))?.orderCount ?? 0,
        totalSpent: byId.get(String(c._id))?.totalSpent ?? 0,
      })),
    });
  })
);

router.get(
  "/customers/:id",
  h(async (req, res) => {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ success: false, error: "Customer not found" });
    const orders = await Order.find({ customer: customer._id }).sort({ createdAt: -1 });
    res.json({ success: true, customer, orders });
  })
);

/* ---------------- 5. Enquiries ---------------- */
router.get(
  "/enquiries",
  h(async (_req, res) => {
    res.json({ success: true, enquiries: await Enquiry.find().sort({ createdAt: -1 }) });
  })
);

router.patch(
  "/enquiries/:id",
  h(async (req, res) => {
    const { status, notes, reply } = req.body as { status?: string; notes?: string; reply?: string };
    const update: Record<string, string> = {};
    if (status) {
      if (!(ENQUIRY_STATUSES as readonly string[]).includes(status)) {
        return res.status(400).json({ success: false, error: "Invalid status" });
      }
      update.status = status;
    }
    if (typeof notes === "string") update.notes = notes;
    if (typeof reply === "string") update.reply = reply;
    const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!enquiry) return res.status(404).json({ success: false, error: "Enquiry not found" });
    res.json({ success: true, enquiry });
  })
);

/* ---------------- 6. Website content ---------------- */
const CONTENT_KEYS = ["homepage", "about", "contact", "banners", "gallery"];

router.get(
  "/content",
  h(async (_req, res) => {
    const docs = await SiteContent.find();
    const content: Record<string, unknown> = {};
    docs.forEach((d) => (content[d.key] = d.data));
    res.json({ success: true, content });
  })
);

router.put(
  "/content/:key",
  h(async (req, res) => {
    const key = req.params.key;
    if (!CONTENT_KEYS.includes(key)) {
      return res.status(400).json({ success: false, error: "Unknown content section" });
    }
    await SiteContent.findOneAndUpdate(
      { key },
      { key, data: (req.body as { data?: unknown }).data ?? {} },
      { upsert: true }
    );
    res.json({ success: true });
  })
);

router.post("/upload", upload.single("image"), (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json({ success: false, error: "No image received" });
  res.status(201).json({ success: true, url: `/uploads/${req.file.filename}` });
});

/* ---------------- 7. Admin accounts (only admins can create admins) ---------------- */
router.get(
  "/admins",
  h(async (_req, res) => {
    const admins = await Admin.find().sort({ createdAt: 1 }).select("username createdAt");
    res.json({ success: true, admins, currentId: res.locals.adminId });
  })
);

router.post(
  "/admins",
  h(async (req, res) => {
    const { username, password } = req.body as { username?: unknown; password?: unknown };
    const name = typeof username === "string" ? username.trim().toLowerCase() : "";
    if (!/^[a-z0-9._-]{3,30}$/.test(name)) {
      return res.status(400).json({ success: false, error: "Username: 3-30 letters, numbers, . _ -" });
    }
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({ success: false, error: "Password must be at least 8 characters" });
    }
    if (await Admin.exists({ username: name })) {
      return res.status(409).json({ success: false, error: "That username is already taken" });
    }
    await Admin.create({ username: name, passwordHash: await bcrypt.hash(password, 12) });
    res.status(201).json({ success: true });
  })
);

router.patch(
  "/admins/:id/password",
  h(async (req, res) => {
    const { password } = req.body as { password?: unknown };
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({ success: false, error: "Password must be at least 8 characters" });
    }
    const admin = await Admin.findByIdAndUpdate(req.params.id, { passwordHash: await bcrypt.hash(password, 12) });
    if (!admin) return res.status(404).json({ success: false, error: "Admin not found" });
    res.json({ success: true });
  })
);

router.delete(
  "/admins/:id",
  h(async (req, res) => {
    if (req.params.id === res.locals.adminId) {
      return res.status(400).json({ success: false, error: "You can't delete your own account" });
    }
    if ((await Admin.countDocuments()) <= 1) {
      return res.status(400).json({ success: false, error: "At least one admin must remain" });
    }
    await Admin.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  })
);

export default router;
