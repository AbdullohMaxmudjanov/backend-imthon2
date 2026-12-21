const mongoose = require("mongoose");
const { Category } = require("../model/categorySchema");
const { categoryValidationSchema, updateCategoryValidationSchema } = require("../validation/categoryValidation");

const hasCategoryCycle = async (categoryId, nextParentId) => {
  const targetId = String(categoryId).toLowerCase();
  const visited = new Set([targetId]);
  let currentId = String(nextParentId).toLowerCase();

  while (currentId) {
    if (visited.has(currentId)) {
      return currentId === targetId;
    }
    visited.add(currentId);
    const parent = await Category.findById(currentId).select("parent_id").lean();
    if (!parent || !parent.parent_id) {
      return false;
    }
    currentId = String(parent.parent_id).toLowerCase();
  }
  return false;
};

const createCategory = async (req, res) => {
  try {
    const { error: validationError, value } = categoryValidationSchema.validate(req.body, {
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
      req.body.parent_id &&
      (!mongoose.isValidObjectId(req.body.parent_id) || !(await Category.exists({ _id: req.body.parent_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "parent_id bo'yicha kategoriya topilmadi",
      });
    }
    const newCategory = await Category.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Kategoriya muvaffaqiyatli qo'shildi",
      category: newCategory,
    });
  } catch (error) {
    console.error("Kategoriya qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Kategoriya qo'shishda xatolik yuz berdi",
    });
  }
};

const getCategories = async (req, res) => {
  try {
    const items = await Category.find({}).populate("parent_id");
    return res.json({
      success: true,
      message: "Barcha kategoriyalar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Kategoriyalar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Kategoriyalar olishda xatolik yuz berdi",
    });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Category.findById(id).populate("parent_id");
    if (!item) {
      return res.status(404).json({ success: false, message: "Kategoriya topilmadi" });
    }
    return res.json({ success: true, message: "Kategoriya topildi", category: item });
  } catch (error) {
    console.error("Kategoriya olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Kategoriya olishda xatolik yuz berdi",
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { error: validationError, value } = updateCategoryValidationSchema.validate(req.body, {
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
    if (req.body.parent_id && String(req.body.parent_id).toLowerCase() === String(id).toLowerCase()) {
      return res.status(400).json({
        success: false,
        message: "Kategoriya o'ziga ota kategoriya bo'la olmaydi",
      });
    }
    if (
      req.body.parent_id &&
      (!mongoose.isValidObjectId(req.body.parent_id) || !(await Category.exists({ _id: req.body.parent_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "parent_id bo'yicha kategoriya topilmadi",
      });
    }
    if (req.body.parent_id && (await hasCategoryCycle(id, req.body.parent_id))) {
      return res.status(400).json({
        success: false,
        message: "Kategoriyalar orasida sikl (A -> B -> A) hosil bo'lishi mumkin emas",
      });
    }
    const updated = await Category.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Kategoriya topilmadi" });
    }
    return res.json({
      success: true,
      message: "Kategoriya muvaffaqiyatli yangilandi",
      updatedCategory: updated,
    });
  } catch (error) {
    console.error("Kategoriya yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Kategoriya yangilashda xatolik yuz berdi",
    });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Category.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Kategoriya topilmadi" });
    }
    return res.json({
      success: true,
      message: "Kategoriya muvaffaqiyatli o'chirildi",
      deletedCategory: deleted,
    });
  } catch (error) {
    console.error("Kategoriya o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Kategoriya o'chirishda xatolik yuz berdi",
    });
  }
};

const searchCategory = async (req, res) => {
  try {
    const rawQuery = req.query.query;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const result = await Category.find({
      $or: [
        { name: { $regex: safeQuery, $options: "i" } },
        { slug: { $regex: safeQuery, $options: "i" } },
      ],
    }).populate("parent_id");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday kategoriya topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Kategoriya qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Kategoriya qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  searchCategory,
};
