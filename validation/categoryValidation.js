const Joi = require("joi");

const parentIdField = Joi.string()
  .hex()
  .length(24)
  .optional()
  .allow(null)
  .empty("")
  .default(null)
  .messages({
    "string.hexOnly": "parent_id faqat hexadecimal belgilardan iborat bo'lishi kerak",
    "string.length": "parent_id 24 belgili bo'lishi kerak",
  });

const updateParentIdField = Joi.string()
  .hex()
  .length(24)
  .optional()
  .allow(null)
  .empty("")
  .messages({
    "string.hexOnly": "parent_id faqat hexadecimal belgilardan iborat bo'lishi kerak",
    "string.length": "parent_id 24 belgili bo'lishi kerak",
  });

const categoryValidationSchema = Joi.object({
  parent_id: parentIdField,
  name: Joi.string().trim().max(80).required(),
  slug: Joi.string().trim().max(80).required(),
});

const updateCategoryValidationSchema = Joi.object({
  parent_id: updateParentIdField,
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
