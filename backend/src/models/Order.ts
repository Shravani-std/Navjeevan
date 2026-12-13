import { Schema, model } from "mongoose";

// Pending -> Processing -> Out for Delivery -> Delivered   (or Cancelled)
export const ORDER_STATUSES = ["Pending", "Processing", "Out for Delivery", "Delivered", "Cancelled"] as const;

const orderSchema = new Schema(
  {
    customer: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: "Product" },
        name: String,
        quantity: { type: Number, min: 1 },
        price: Number,
      },
    ],
    total: { type: Number, required: true, min: 0 },
    address: { type: String, default: "" },
    note: { type: String, default: "" },
    paymentMethod: { type: String, default: "Cash on Delivery" },
    status: { type: String, enum: ORDER_STATUSES, default: "Pending" },
    // Filled in by the admin when the order is sent out (delivery person, expected time, etc.)
    dispatchNote: { type: String, default: "" },
    dispatchedAt: { type: Date },
    deliveredAt: { type: Date },
  },
  { timestamps: true }
);

export default model("Order", orderSchema);
