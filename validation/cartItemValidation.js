const Joi = require("joi");

const cartItemValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  product_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().integer().min(1).optional(),
});

const updateCartItemValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  product_id: Joi.string().hex().length(24).optional(),
  quantity: Joi.number().integer().min(1).optional(),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  cartItemValidationSchema,
  updateCartItemValidationSchema,
};
