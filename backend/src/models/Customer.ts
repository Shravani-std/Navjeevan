import { Schema, model } from "mongoose";

// A Customer is a registered website user (login + signup).
const customerSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, unique: true, trim: true },
    email: { type: String, trim: true, lowercase: true, unique: true, sparse: true },
    address: { type: String, default: "", trim: true },
    passwordHash: { type: String, select: false }, // never returned unless asked for
  },
  { timestamps: true }
);

export default model("Customer", customerSchema);
