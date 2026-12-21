const { Schema, model } = require("mongoose");

const userSchema = new Schema({
  first_name: { type: String, required: true, trim: true, maxlength: 50 },
  last_name: { type: String, required: true, trim: true, maxlength: 50 },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 120 },
  phone_number: { type: String, trim: true, maxlength: 20 },
  password_hash: { type: String, required: true, trim: true, maxlength: 255 },
  birth_date: { type: Date, default: null },
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now },
});

const User = model("user", userSchema);

module.exports = { User };
