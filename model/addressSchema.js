const { Schema, model } = require("mongoose");

const addressSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: "user", required: true },
  city: { type: String, required: true, trim: true, maxlength: 60 },
  district: { type: String, trim: true, maxlength: 60 },
  street: { type: String, required: true, trim: true, maxlength: 120 },
  house_number: { type: String, trim: true, maxlength: 10 },
  postal_code: { type: String, trim: true, maxlength: 10 },
  is_default: { type: Boolean, default: false },
});

const Address = model("address", addressSchema);

module.exports = { Address };
