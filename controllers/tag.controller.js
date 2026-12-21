const mongoose = require("mongoose");
const { Tag } = require("../model/tagSchema");
const { tagValidationSchema, updateTagValidationSchema } = require("../validation/tagValidation");

const createTag = async (req, res) => {
  try {
    const { error: validationError, value } = tagValidationSchema.validate(req.body, {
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

    const newTag = await Tag.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Teg muvaffaqiyatli qo'shildi",
      tag: newTag,
    });
  } catch (error) {
    console.error("Teg qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Teg qo'shishda xatolik yuz berdi",
    });
  }
};

const getTags = async (req, res) => {
  try {
    const items = await Tag.find({});
    return res.json({
      success: true,
      message: "Barcha teglar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Teglar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Teglar olishda xatolik yuz berdi",
    });
  }
};

const getTagById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Tag.findById(id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Teg topilmadi" });
    }
    return res.json({ success: true, message: "Teg topildi", tag: item });
  } catch (error) {
    console.error("Teg olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Teg olishda xatolik yuz berdi",
    });
  }
};

const updateTag = async (req, res) => {
  try {
    const { error: validationError, value } = updateTagValidationSchema.validate(req.body, {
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
    const updated = await Tag.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Teg topilmadi" });
    }
    return res.json({
      success: true,
      message: "Teg muvaffaqiyatli yangilandi",
      updatedTag: updated,
    });
  } catch (error) {
    console.error("Teg yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Teg yangilashda xatolik yuz berdi",
    });
  }
};

const deleteTag = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Tag.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Teg topilmadi" });
    }
    return res.json({
      success: true,
      message: "Teg muvaffaqiyatli o'chirildi",
      deletedTag: deleted,
    });
  } catch (error) {
    console.error("Teg o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Teg o'chirishda xatolik yuz berdi",
    });
  }
};

const searchTag = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const result = await Tag.find({
      $or: [
        { name: { $regex: safeQuery, $options: "i" } },
      ],
    });
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday teg topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Teg qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Teg qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createTag,
  getTags,
  getTagById,
  updateTag,
  deleteTag,
  searchTag,
};
