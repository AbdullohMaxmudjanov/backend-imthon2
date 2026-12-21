const mongoose = require("mongoose");
const { Coupon } = require("../model/couponSchema");
const { couponValidationSchema, updateCouponValidationSchema } = require("../validation/couponValidation");

const createCoupon = async (req, res) => {
  try {
    const { error: validationError, value } = couponValidationSchema.validate(req.body, {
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

    const newCoupon = await Coupon.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Kupon muvaffaqiyatli qo'shildi",
      coupon: newCoupon,
    });
  } catch (error) {
    console.error("Kupon qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Kupon qo'shishda xatolik yuz berdi",
    });
  }
};

const getCoupons = async (req, res) => {
  try {
    const items = await Coupon.find({});
    return res.json({
      success: true,
      message: "Barcha kuponlar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Kuponlar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Kuponlar olishda xatolik yuz berdi",
    });
  }
};

const getCouponById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Coupon.findById(id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Kupon topilmadi" });
    }
    return res.json({ success: true, message: "Kupon topildi", coupon: item });
  } catch (error) {
    console.error("Kupon olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Kupon olishda xatolik yuz berdi",
    });
  }
};

const updateCoupon = async (req, res) => {
  try {
    const { error: validationError, value } = updateCouponValidationSchema.validate(req.body, {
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
    const updated = await Coupon.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Kupon topilmadi" });
    }
    return res.json({
      success: true,
      message: "Kupon muvaffaqiyatli yangilandi",
      updatedCoupon: updated,
    });
  } catch (error) {
    console.error("Kupon yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Kupon yangilashda xatolik yuz berdi",
    });
  }
};

const deleteCoupon = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Coupon.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Kupon topilmadi" });
    }
    return res.json({
      success: true,
      message: "Kupon muvaffaqiyatli o'chirildi",
      deletedCoupon: deleted,
    });
  } catch (error) {
    console.error("Kupon o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Kupon o'chirishda xatolik yuz berdi",
    });
  }
};

const searchCoupon = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const result = await Coupon.find({
      $or: [
        { code: { $regex: safeQuery, $options: "i" } },
      ],
    });
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday kupon topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Kupon qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Kupon qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createCoupon,
  getCoupons,
  getCouponById,
  updateCoupon,
  deleteCoupon,
  searchCoupon,
};
