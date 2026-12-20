const { Schema, model } = require("mongoose");

const couponSchema = new Schema({
  code: { type: String, required: true, unique: true, trim: true, uppercase: true, maxlength: 30 },
  discount_percent: { type: Number, required: true, min: 1, max: 100 },
  valid_from: { type: Date, required: true },
  valid_to: { type: Date, required: true },
  usage_limit: { type: Number, min: 1 },
  is_active: { type: Boolean, default: true },
});

const Coupon = model("coupon", couponSchema);

module.exports = { Coupon };
