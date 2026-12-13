import { Schema, model } from "mongoose";

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    pack: { type: String, default: "" },
    blurb: { type: String, default: "" }, // description
    price: { type: Number, default: 0, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    image: { type: String, default: "" }, // e.g. /uploads/123.jpg
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default model("Product", productSchema);
