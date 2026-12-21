const Joi = require("joi");

const birthDateField = Joi.date()
  .iso()
  .optional()
  .allow(null)
  .empty("")
  .messages({
    "date.format": "Tug'ilgan sana YYYY-MM-DD formatida bo'lishi kerak (masalan: 2011-08-19)",
    "date.base": "Tug'ilgan sana to'g'ri sana bo'lishi kerak",
  });

const userValidationSchema = Joi.object({
  first_name: Joi.string().trim().min(2).max(50).required(),
  last_name: Joi.string().trim().min(2).max(50).required(),
  email: Joi.string().trim().lowercase().email().required(),
  phone_number: Joi.string().trim().max(20).pattern(/^\+998\d{9}$/).optional(),
  password: Joi.string().trim().min(8).max(30).pattern(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/).required(),
  birth_date: birthDateField,
  is_active: Joi.boolean().optional(),
});

const updateUserValidationSchema = Joi.object({
  first_name: Joi.string().trim().min(2).max(50).optional(),
  last_name: Joi.string().trim().min(2).max(50).optional(),
  email: Joi.string().trim().lowercase().email().optional(),
  phone_number: Joi.string().trim().max(20).pattern(/^\+998\d{9}$/).optional(),
  password: Joi.string().trim().min(8).max(30).pattern(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/).optional(),
  birth_date: birthDateField,
  is_active: Joi.boolean().optional(),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

const loginValidationSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().required(),
});

module.exports = {
  userValidationSchema,
  updateUserValidationSchema,
  loginValidationSchema,
};
