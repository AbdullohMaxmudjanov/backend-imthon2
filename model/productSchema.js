const { Schema, model } = require("mongoose");
const MONEY_MAX = 999999999999.99;
const roundMoney = (value) => {
  if (value === undefined || value === null || value === "") return value;
  const num = Number(value);
  if (!Number.isFinite(num)) return value;
  return Math.round((num + Number.EPSILON) * 100) / 100;
};


const productSchema = new Schema({
  category_id: { type: Schema.Types.ObjectId, ref: "category", required: true },
  brand_id: { type: Schema.Types.ObjectId, ref: "brand" },
  name: { type: String, required: true, trim: true, maxlength: 150 },
  description: { type: String, trim: true, maxlength: 5000 },
  price: { type: Number, required: true, min: 0, max: MONEY_MAX, set: roundMoney },
  discount_percent: { type: Number, min: 0, max: 100, default: 0 },
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now },
});

const Product = model("product", productSchema);

module.exports = { Product };
