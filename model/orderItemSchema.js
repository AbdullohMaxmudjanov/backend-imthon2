const { Schema, model } = require("mongoose");
const MONEY_MAX = 999999999999.99;
const roundMoney = (value) => {
  if (value === undefined || value === null || value === "") return value;
  const num = Number(value);
  if (!Number.isFinite(num)) return value;
  return Math.round((num + Number.EPSILON) * 100) / 100;
};


const orderItemSchema = new Schema({
  order_id: { type: Schema.Types.ObjectId, ref: "order", required: true },
  product_id: { type: Schema.Types.ObjectId, ref: "product", required: true },
  quantity: { type: Number, required: true, min: 1 },
  unit_price: { type: Number, required: true, min: 0, max: MONEY_MAX, set: roundMoney },
});

const OrderItem = model("order_item", orderItemSchema);

module.exports = { OrderItem };
