import { Types } from "mongoose";
import Product from "../models/Product";

type Line = { product?: Types.ObjectId | null; quantity?: number | null };

// Put the stock of cancelled orders back on the shelf
export async function restockOrderItems(items: Iterable<Line>): Promise<void> {
  for (const it of items) {
    if (it.product && it.quantity) {
      await Product.updateOne({ _id: it.product }, { $inc: { stock: it.quantity } });
    }
  }
}
