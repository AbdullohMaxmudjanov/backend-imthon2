const Joi = require("joi");
const MONEY_MAX = 999999999999.99;

const paymentValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).required(),
  amount: Joi.number().precision(2).min(0).max(MONEY_MAX).required(),
  method: Joi.string().trim().max(20).valid("card", "cash", "click", "payme", "uzum").required(),
  status: Joi.string().trim().max(20).valid("pending", "paid", "failed", "refunded").optional(),
  transaction_code: Joi.string().trim().max(64).optional().allow(""),
  paid_at: Joi.date().iso().optional().allow(null),
});

const updatePaymentValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).optional(),
  amount: Joi.number().precision(2).min(0).max(MONEY_MAX).optional(),
  method: Joi.string().trim().max(20).valid("card", "cash", "click", "payme", "uzum").optional(),
  status: Joi.string().trim().max(20).valid("pending", "paid", "failed", "refunded").optional(),
  transaction_code: Joi.string().trim().max(64).optional().allow(""),
  paid_at: Joi.date().iso().optional().allow(null),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  paymentValidationSchema,
  updatePaymentValidationSchema,
};
