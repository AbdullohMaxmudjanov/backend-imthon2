const Joi = require("joi");

const couponValidationSchema = Joi.object({
  code: Joi.string().trim().max(30).required(),
  discount_percent: Joi.number().integer().min(1).max(100).required(),
  valid_from: Joi.date().iso().required(),
  valid_to: Joi.date().iso().required(),
  usage_limit: Joi.number().integer().min(1).optional().allow(null),
  is_active: Joi.boolean().optional(),
});

const updateCouponValidationSchema = Joi.object({
  code: Joi.string().trim().max(30).optional(),
  discount_percent: Joi.number().integer().min(1).max(100).optional(),
  valid_from: Joi.date().iso().optional(),
  valid_to: Joi.date().iso().optional(),
  usage_limit: Joi.number().integer().min(1).optional().allow(null),
  is_active: Joi.boolean().optional(),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  couponValidationSchema,
  updateCouponValidationSchema,
};
