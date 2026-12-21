const { Schema, model } = require("mongoose");

const categorySchema = new Schema({
  parent_id: {
    type: String,
    trim: true,
    match: /^[0-9a-fA-F]{24}$/,
    set: (value) => (value === "" ? null : value),
    default: null,
  },
  name: { type: String, required: true, trim: true, maxlength: 80 },
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 80 },
});

const Category = model("category", categorySchema);

module.exports = { Category };
