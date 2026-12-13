import { Router, Request, Response, NextFunction } from "express";
import Product from "../models/Product";
import SiteContent from "../models/SiteContent";

const router = Router();

const h =
  (fn: (req: Request, res: Response) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) =>
    fn(req, res).catch(next);

// Products shown on the public website (only the ones the admin left visible)
router.get(
  "/products",
  h(async (_req, res) => {
    const products = await Product.find({ isActive: true })
      .sort({ createdAt: 1 })
      .select("name category pack blurb price stock image");
    res.json({ success: true, products });
  })
);

// Homepage / about / contact / banners / gallery content managed by the admin
router.get(
  "/content",
  h(async (_req, res) => {
    const docs = await SiteContent.find();
    const content: Record<string, unknown> = {};
    docs.forEach((d) => (content[d.key] = d.data));
    res.json({ success: true, content });
  })
);

export default router;
