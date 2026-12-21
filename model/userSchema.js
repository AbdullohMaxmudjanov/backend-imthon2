const { Schema, model } = require("mongoose");
const { normalizeBirthDate, BIRTH_DATE_MESSAGE } = require("../utils/date");

const userSchema = new Schema({
  first_name: { type: String, required: true, trim: true, maxlength: 50 },
  last_name: { type: String, required: true, trim: true, maxlength: 50 },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 120 },
  phone_number: { type: String, trim: true, maxlength: 20 },
  password_hash: { type: String, required: true, trim: true, maxlength: 255 },
  birth_date: {
    type: String,
    trim: true,
    set: (value) => normalizeBirthDate(value) ?? value,
    validate: {
      validator: (value) => !value || normalizeBirthDate(value) === value,
      message: BIRTH_DATE_MESSAGE,
    },
  },
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now },
});

const User = model("user", userSchema);

module.exports = { User };
