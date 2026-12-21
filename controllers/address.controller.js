const mongoose = require("mongoose");
const { Address } = require("../model/addressSchema");
const { User } = require("../model/userSchema");
const { addressValidationSchema, updateAddressValidationSchema } = require("../validation/addressValidation");

const createAddress = async (req, res) => {
  try {
    const { error: validationError, value } = addressValidationSchema.validate(req.body, {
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
      req.body.user_id &&
      (!mongoose.isValidObjectId(req.body.user_id) || !(await User.exists({ _id: req.body.user_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "user_id bo'yicha ma'lumot topilmadi",
      });
    }
    const newAddress = await Address.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Manzil muvaffaqiyatli qo'shildi",
      address: newAddress,
    });
  } catch (error) {
    console.error("Manzil qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Manzil qo'shishda xatolik yuz berdi",
    });
  }
};

const getAddresses = async (req, res) => {
  try {
    const items = await Address.find({})
      .populate("user_id", "-password_hash");
    return res.json({
      success: true,
      message: "Barcha manzillar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Manzillar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Manzillar olishda xatolik yuz berdi",
    });
  }
};

const getAddressById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Address.findById(id)
      .populate("user_id", "-password_hash");
    if (!item) {
      return res.status(404).json({ success: false, message: "Manzil topilmadi" });
    }
    return res.json({ success: true, message: "Manzil topildi", address: item });
  } catch (error) {
    console.error("Manzil olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Manzil olishda xatolik yuz berdi",
    });
  }
};

const updateAddress = async (req, res) => {
  try {
    const { error: validationError, value } = updateAddressValidationSchema.validate(req.body, {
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
      req.body.user_id &&
      (!mongoose.isValidObjectId(req.body.user_id) || !(await User.exists({ _id: req.body.user_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "user_id bo'yicha ma'lumot topilmadi",
      });
    }
    const updated = await Address.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Manzil topilmadi" });
    }
    return res.json({
      success: true,
      message: "Manzil muvaffaqiyatli yangilandi",
      updatedAddress: updated,
    });
  } catch (error) {
    console.error("Manzil yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Manzil yangilashda xatolik yuz berdi",
    });
  }
};

const deleteAddress = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Address.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Manzil topilmadi" });
    }
    return res.json({
      success: true,
      message: "Manzil muvaffaqiyatli o'chirildi",
      deletedAddress: deleted,
    });
  } catch (error) {
    console.error("Manzil o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Manzil o'chirishda xatolik yuz berdi",
    });
  }
};

const getAddressesByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await Address.find({ user_id: userId })
      .populate("user_id", "-password_hash");
    return res.json({ success: true, message: "Foydalanuvchining manzillarini olish", innerData: items });
  } catch (error) {
    console.error("Foydalanuvchining manzillarini olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Foydalanuvchining manzillarini olish vaqtida xatolik yuz berdi",
    });
  }
};

const searchAddress = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const result = await Address.find({
      $or: [
        { city: { $regex: safeQuery, $options: "i" } },
        { district: { $regex: safeQuery, $options: "i" } },
        { street: { $regex: safeQuery, $options: "i" } },
        { house_number: { $regex: safeQuery, $options: "i" } },
        { postal_code: { $regex: safeQuery, $options: "i" } },
      ],
    }).populate("user_id", "-password_hash");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday manzil topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Manzil qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Manzil qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createAddress,
  getAddresses,
  getAddressById,
  updateAddress,
  deleteAddress,
  getAddressesByUser,
  searchAddress,
};
