const Joi = require("joi");

const brandValidationSchema = Joi.object({
  name: Joi.string().trim().max(80).required(),
  country: Joi.string().trim().max(60).optional().allow(""),
  website: Joi.string().trim().max(120).optional().allow(""),
});

const updateBrandValidationSchema = Joi.object({
  name: Joi.string().trim().max(80).optional(),
  country: Joi.string().trim().max(60).optional().allow(""),
  website: Joi.string().trim().max(120).optional().allow(""),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  brandValidationSchema,
  updateBrandValidationSchema,
};
