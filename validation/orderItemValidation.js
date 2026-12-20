const Joi = require("joi");
const MONEY_MAX = 999999999999.99;

const orderItemValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).required(),
  product_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().integer().min(1).required(),
  unit_price: Joi.number().precision(2).min(0).max(MONEY_MAX).required(),
});

const updateOrderItemValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).optional(),
  product_id: Joi.string().hex().length(24).optional(),
  quantity: Joi.number().integer().min(1).optional(),
  unit_price: Joi.number().precision(2).min(0).max(MONEY_MAX).optional(),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  orderItemValidationSchema,
  updateOrderItemValidationSchema,
};
