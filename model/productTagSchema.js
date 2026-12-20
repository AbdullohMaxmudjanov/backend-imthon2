const { Schema, model } = require("mongoose");

const productTagSchema = new Schema({
  product_id: { type: Schema.Types.ObjectId, ref: "product", required: true },
  tag_id: { type: Schema.Types.ObjectId, ref: "tag", required: true },
});

productTagSchema.index({ product_id: 1, tag_id: 1 }, { unique: true });

const ProductTag = model("product_tag", productTagSchema);

module.exports = { ProductTag };
