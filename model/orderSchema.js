const { Schema, model } = require("mongoose");
const MONEY_MAX = 999999999999.99;
const roundMoney = (value) => {
  if (value === undefined || value === null || value === "") return value;
  const num = Number(value);
  if (!Number.isFinite(num)) return value;
  return Math.round((num + Number.EPSILON) * 100) / 100;
};


const orderSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: "user", required: true },
  address_id: { type: Schema.Types.ObjectId, ref: "address", required: true },
  coupon_id: { type: Schema.Types.ObjectId, ref: "coupon" },
  status: { type: String, trim: true, enum: ["pending","paid","shipped","delivered","cancelled"], maxlength: 20, default: "pending" },
  total_amount: { type: Number, required: true, min: 0, max: MONEY_MAX, set: roundMoney },
  ordered_at: { type: Date, default: Date.now },
  delivered_at: { type: Date },
});

const Order = model("order", orderSchema);

module.exports = { Order };
