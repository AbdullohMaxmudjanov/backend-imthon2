const Joi = require("joi");

const normalizedParentIdField = Joi.any()
  .custom((value, helpers) => {
    if (value === null) return null;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed === "") return null;
      if (/^[0-9a-fA-F]{24}$/.test(trimmed)) return trimmed;
    }
    return helpers.error("any.invalid");
  })
  .messages({
    "any.invalid": "parent_id 24 belgili hexadecimal ID yoki null bo'lishi kerak",
  });

const categoryValidationSchema = Joi.object({
  parent_id: normalizedParentIdField.optional().default(null),
  name: Joi.string().trim().max(80).required(),
  slug: Joi.string().trim().max(80).required(),
});

const updateCategoryValidationSchema = Joi.object({
  parent_id: normalizedParentIdField.optional(),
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
