const Joi = require("joi");

const productTagValidationSchema = Joi.object({
  product_id: Joi.string().hex().length(24).required(),
  tag_id: Joi.string().hex().length(24).required(),
});

const updateProductTagValidationSchema = Joi.object({
  product_id: Joi.string().hex().length(24).optional(),
  tag_id: Joi.string().hex().length(24).optional(),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  productTagValidationSchema,
  updateProductTagValidationSchema,
};
