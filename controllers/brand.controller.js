const mongoose = require("mongoose");
const { Brand } = require("../model/brandSchema");
const { brandValidationSchema, updateBrandValidationSchema } = require("../validation/brandValidation");

const createBrand = async (req, res) => {
  try {
    const { error: validationError, value } = brandValidationSchema.validate(req.body, {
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

    const newBrand = await Brand.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Brend muvaffaqiyatli qo'shildi",
      brand: newBrand,
    });
  } catch (error) {
    console.error("Brend qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Brend qo'shishda xatolik yuz berdi",
    });
  }
};

const getBrands = async (req, res) => {
  try {
    const items = await Brand.find({});
    return res.json({
      success: true,
      message: "Barcha brendlar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Brendlar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Brendlar olishda xatolik yuz berdi",
    });
  }
};

const getBrandById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Brand.findById(id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Brend topilmadi" });
    }
    return res.json({ success: true, message: "Brend topildi", brand: item });
  } catch (error) {
    console.error("Brend olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Brend olishda xatolik yuz berdi",
    });
  }
};

const updateBrand = async (req, res) => {
  try {
    const { error: validationError, value } = updateBrandValidationSchema.validate(req.body, {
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
    const updated = await Brand.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Brend topilmadi" });
    }
    return res.json({
      success: true,
      message: "Brend muvaffaqiyatli yangilandi",
      updatedBrand: updated,
    });
  } catch (error) {
    console.error("Brend yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Brend yangilashda xatolik yuz berdi",
    });
  }
};

const deleteBrand = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Brand.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Brend topilmadi" });
    }
    return res.json({
      success: true,
      message: "Brend muvaffaqiyatli o'chirildi",
      deletedBrand: deleted,
    });
  } catch (error) {
    console.error("Brend o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Brend o'chirishda xatolik yuz berdi",
    });
  }
};

const searchBrand = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const result = await Brand.find({
      $or: [
        { name: { $regex: safeQuery, $options: "i" } },
        { country: { $regex: safeQuery, $options: "i" } },
      ],
    });
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday brend topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Brend qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Brend qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createBrand,
  getBrands,
  getBrandById,
  updateBrand,
  deleteBrand,
  searchBrand,
};
