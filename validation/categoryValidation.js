const Joi = require("joi");

const parentIdField = Joi.string()
  .hex()
  .length(24)
  .optional()
  .allow(null, "")
  .empty("");

const categoryValidationSchema = Joi.object({
  parent_id: parentIdField,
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
