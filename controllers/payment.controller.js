const mongoose = require("mongoose");
const { Payment } = require("../model/paymentSchema");
const { Order } = require("../model/orderSchema");
const { paymentValidationSchema, updatePaymentValidationSchema } = require("../validation/paymentValidation");

const createPayment = async (req, res) => {
  try {
    const { error: validationError, value } = paymentValidationSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError.details.map((item) => item.message).join("; "),
      });
    }
    req.body = value;

    if (
      req.body.order_id &&
      (!mongoose.isValidObjectId(req.body.order_id) || !(await Order.exists({ _id: req.body.order_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "order_id bo'yicha ma'lumot topilmadi",
      });
    }
    const newPayment = await Payment.create(req.body);
    return res.status(201).json({
      success: true,
      message: "To'lov muvaffaqiyatli qo'shildi",
      payment: newPayment,
    });
  } catch (error) {
    console.error("To'lov qo'shishda xatolik yuz berdi:", error);
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Bunday ma'lumot allaqachon mavjud",
      });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors).map((item) => item.message).join("; "),
      });
    }
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: To'lov qo'shishda xatolik yuz berdi",
    });
  }
};

const getPayments = async (req, res) => {
  try {
    const items = await Payment.find({})
      .populate("order_id");
    return res.json({
      success: true,
      message: "Barcha to'lovlar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("To'lovlar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: To'lovlar olishda xatolik yuz berdi",
    });
  }
};

const getPaymentById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Payment.findById(id)
      .populate("order_id");
    if (!item) {
      return res.status(404).json({ success: false, message: "To'lov topilmadi" });
    }
    return res.json({ success: true, message: "To'lov topildi", payment: item });
  } catch (error) {
    console.error("To'lov olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: To'lov olishda xatolik yuz berdi",
    });
  }
};

const updatePayment = async (req, res) => {
  try {
    const { error: validationError, value } = updatePaymentValidationSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError.details.map((item) => item.message).join("; "),
      });
    }
    req.body = value;

    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    if (
      req.body.order_id &&
      (!mongoose.isValidObjectId(req.body.order_id) || !(await Order.exists({ _id: req.body.order_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "order_id bo'yicha ma'lumot topilmadi",
      });
    }
    const updated = await Payment.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "To'lov topilmadi" });
    }
    return res.json({
      success: true,
      message: "To'lov muvaffaqiyatli yangilandi",
      updatedPayment: updated,
    });
  } catch (error) {
    console.error("To'lov yangilashda xatolik yuz berdi:", error);
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Bunday ma'lumot allaqachon mavjud",
      });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors).map((item) => item.message).join("; "),
      });
    }
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: To'lov yangilashda xatolik yuz berdi",
    });
  }
};

const deletePayment = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Payment.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "To'lov topilmadi" });
    }
    return res.json({
      success: true,
      message: "To'lov muvaffaqiyatli o'chirildi",
      deletedPayment: deleted,
    });
  } catch (error) {
    console.error("To'lov o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: To'lov o'chirishda xatolik yuz berdi",
    });
  }
};

const searchPayment = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const filters = [
      { method: { $regex: safeQuery, $options: "i" } },
      { status: { $regex: safeQuery, $options: "i" } },
      { transaction_code: { $regex: safeQuery, $options: "i" } },
    ];
    if (mongoose.isValidObjectId(query)) {
      filters.push({ order_id: query });
    }

    const result = await Payment.find({ $or: filters }).populate("order_id");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday to'lov topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("To'lov qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: To'lov qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
  searchPayment,
};
