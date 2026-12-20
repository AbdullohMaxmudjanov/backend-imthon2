const { Schema, model } = require("mongoose");

const inventorySchema = new Schema({
  product_id: { type: Schema.Types.ObjectId, ref: "product", required: true },
  warehouse_id: { type: Schema.Types.ObjectId, ref: "warehouse", required: true },
  quantity: { type: Number, min: 0, default: 0 },
  updated_at: { type: Date, default: Date.now },
});

inventorySchema.index({ product_id: 1, warehouse_id: 1 }, { unique: true });

const Inventory = model("inventory", inventorySchema);

module.exports = { Inventory };
