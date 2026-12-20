const { Schema, model } = require("mongoose");

const reviewSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: "user", required: true },
  product_id: { type: Schema.Types.ObjectId, ref: "product", required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, trim: true, maxlength: 2000 },
  created_at: { type: Date, default: Date.now },
});

const Review = model("review", reviewSchema);

module.exports = { Review };
