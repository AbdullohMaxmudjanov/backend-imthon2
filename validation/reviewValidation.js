const Joi = require("joi");

const reviewValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  product_id: Joi.string().hex().length(24).required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  comment: Joi.string().trim().max(2000).optional().allow(""),
});

const updateReviewValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  product_id: Joi.string().hex().length(24).optional(),
  rating: Joi.number().integer().min(1).max(5).optional(),
  comment: Joi.string().trim().max(2000).optional().allow(""),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  reviewValidationSchema,
  updateReviewValidationSchema,
};
