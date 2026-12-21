const Joi = require("joi");

const parentIdField = Joi.string()
  .hex()
  .length(24)
  .optional()
  .allow(null, "")
  .empty("");

const requiredParentIdField = Joi.string()
  .hex()
  .length(24)
  .required()
  .messages({
    "string.empty": "parent_id bo'sh bo'lmasligi kerak",
    "string.hexOnly": "parent_id faqat hexadecimal belgilardan iborat bo'lishi kerak",
    "string.length": "parent_id 24 belgili bo'lishi kerak",
    "any.required": "parent_id kiritilishi shart",
  });

const categoryValidationSchema = Joi.object({
  parent_id: requiredParentIdField,
  name: Joi.string().trim().max(80).required(),
  slug: Joi.string().trim().max(80).required(),
});

const updateCategoryValidationSchema = Joi.object({
  parent_id: parentIdField,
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
