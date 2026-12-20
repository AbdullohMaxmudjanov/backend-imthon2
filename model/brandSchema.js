const { Schema, model } = require("mongoose");

const brandSchema = new Schema({
  name: { type: String, required: true, unique: true, trim: true, maxlength: 80 },
  country: { type: String, trim: true, maxlength: 60 },
  website: { type: String, trim: true, maxlength: 120 },
});

const Brand = model("brand", brandSchema);

module.exports = { Brand };
