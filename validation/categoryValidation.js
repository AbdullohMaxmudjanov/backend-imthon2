const Joi = require("joi");

const parentIdSchema = Joi.string()
  .trim()
  .hex()
  .length(24)
  .messages({
    "string.base": "parent_id 24 belgili hexadecimal user ID bo'lishi kerak",
    "string.hex": "parent_id 24 belgili hexadecimal user ID bo'lishi kerak",
    "string.length": "parent_id 24 belgili hexadecimal user ID bo'lishi kerak",
    "string.empty": "parent_id bo'sh bo'lishi mumkin emas",
    "any.required": "parent_id (user ID) kiritilishi shart",
  });

const categoryValidationSchema = Joi.object({
  parent_id: parentIdSchema.required(),
  name: Joi.string().trim().max(80).required(),
  slug: Joi.string().trim().max(80).required(),
});

const updateCategoryValidationSchema = Joi.object({
  parent_id: parentIdSchema.optional(),
  name: Joi.string().trim().max(80).optional(),
  slug: Joi.string().trim().max(80).optional(),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  categoryValidationSchema,
  updateCategoryValidationSchema,
};
