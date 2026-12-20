const { Schema, model } = require("mongoose");
const MONEY_MAX = 999999999999.99;
const roundMoney = (value) => {
  if (value === undefined || value === null || value === "") return value;
  const num = Number(value);
  if (!Number.isFinite(num)) return value;
  return Math.round((num + Number.EPSILON) * 100) / 100;
};


const paymentSchema = new Schema({
  order_id: { type: Schema.Types.ObjectId, ref: "order", required: true, unique: true },
  amount: { type: Number, required: true, min: 0, max: MONEY_MAX, set: roundMoney },
  method: { type: String, required: true, trim: true, enum: ["card","cash","click","payme","uzum"], maxlength: 20 },
  status: { type: String, trim: true, enum: ["pending","paid","failed","refunded"], maxlength: 20, default: "pending" },
  transaction_code: { type: String, trim: true, maxlength: 64 },
  paid_at: { type: Date },
});

const Payment = model("payment", paymentSchema);

module.exports = { Payment };
