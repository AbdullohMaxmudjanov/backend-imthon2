const Joi = require("joi");

const tagValidationSchema = Joi.object({
  name: Joi.string().trim().max(50).required(),
});

const updateTagValidationSchema = Joi.object({
  name: Joi.string().trim().max(50).optional(),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  tagValidationSchema,
  updateTagValidationSchema,
};
