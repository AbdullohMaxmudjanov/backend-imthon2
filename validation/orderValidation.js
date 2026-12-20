const Joi = require("joi");
const MONEY_MAX = 999999999999.99;

const orderValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  address_id: Joi.string().hex().length(24).required(),
  coupon_id: Joi.string().hex().length(24).optional().allow(null),
  status: Joi.string().trim().max(20).valid("pending", "paid", "shipped", "delivered", "cancelled").optional(),
  total_amount: Joi.number().precision(2).min(0).max(MONEY_MAX).required(),
  delivered_at: Joi.date().iso().optional().allow(null),
});

const updateOrderValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  address_id: Joi.string().hex().length(24).optional(),
  coupon_id: Joi.string().hex().length(24).optional().allow(null),
  status: Joi.string().trim().max(20).valid("pending", "paid", "shipped", "delivered", "cancelled").optional(),
  total_amount: Joi.number().precision(2).min(0).max(MONEY_MAX).optional(),
  delivered_at: Joi.date().iso().optional().allow(null),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  orderValidationSchema,
  updateOrderValidationSchema,
};
