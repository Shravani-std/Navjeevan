import { Schema, model } from "mongoose";

export const ENQUIRY_STATUSES = ["New", "In Progress", "Replied", "Closed"] as const;

const enquirySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "Customer" }, // set when a logged-in user sends it
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "" },
    message: { type: String, required: true },
    status: { type: String, enum: ENQUIRY_STATUSES, default: "New" },
    notes: { type: String, default: "" }, // internal notes (admin only)
    reply: { type: String, default: "" }, // shown to the user in their dashboard
  },
  { timestamps: true }
);

export default model("Enquiry", enquirySchema);
