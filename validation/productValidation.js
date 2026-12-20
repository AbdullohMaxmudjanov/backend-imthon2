const Joi = require("joi");
const MONEY_MAX = 999999999999.99;

const productValidationSchema = Joi.object({
  category_id: Joi.string().hex().length(24).required(),
  brand_id: Joi.string().hex().length(24).optional().allow(null),
  name: Joi.string().trim().max(150).required(),
  description: Joi.string().trim().max(5000).optional().allow(""),
  price: Joi.number().precision(2).min(0).max(MONEY_MAX).required(),
  discount_percent: Joi.number().integer().min(0).max(100).optional(),
  is_active: Joi.boolean().optional(),
});

const updateProductValidationSchema = Joi.object({
  category_id: Joi.string().hex().length(24).optional(),
  brand_id: Joi.string().hex().length(24).optional().allow(null),
  name: Joi.string().trim().max(150).optional(),
  description: Joi.string().trim().max(5000).optional().allow(""),
  price: Joi.number().precision(2).min(0).max(MONEY_MAX).optional(),
  discount_percent: Joi.number().integer().min(0).max(100).optional(),
  is_active: Joi.boolean().optional(),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  productValidationSchema,
  updateProductValidationSchema,
};
