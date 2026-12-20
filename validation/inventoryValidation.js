const Joi = require("joi");

const inventoryValidationSchema = Joi.object({
  product_id: Joi.string().hex().length(24).required(),
  warehouse_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().integer().min(0).optional(),
});

const updateInventoryValidationSchema = Joi.object({
  product_id: Joi.string().hex().length(24).optional(),
  warehouse_id: Joi.string().hex().length(24).optional(),
  quantity: Joi.number().integer().min(0).optional(),
})
  .min(1)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi kerak",
  });

module.exports = {
  inventoryValidationSchema,
  updateInventoryValidationSchema,
};
