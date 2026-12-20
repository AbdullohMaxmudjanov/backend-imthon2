const { Schema, model } = require("mongoose");

const cartItemSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: "user", required: true },
  product_id: { type: Schema.Types.ObjectId, ref: "product", required: true },
  quantity: { type: Number, min: 1, default: 1 },
  added_at: { type: Date, default: Date.now },
});

cartItemSchema.index({ user_id: 1, product_id: 1 }, { unique: true });

const CartItem = model("cart_item", cartItemSchema);

module.exports = { CartItem };
