import { Schema, model } from "mongoose";

// One document per section: homepage, about, contact, banners, gallery
const siteContentSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default model("SiteContent", siteContentSchema);
