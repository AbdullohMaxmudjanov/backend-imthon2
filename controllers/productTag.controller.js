const mongoose = require("mongoose");
const { ProductTag } = require("../model/productTagSchema");
const { Product } = require("../model/productSchema");
const { Tag } = require("../model/tagSchema");
const { productTagValidationSchema, updateProductTagValidationSchema } = require("../validation/productTagValidation");

const createProductTag = async (req, res) => {
  try {
    const { error: validationError, value } = productTagValidationSchema.validate(req.body, {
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
      req.body.product_id &&
      (!mongoose.isValidObjectId(req.body.product_id) || !(await Product.exists({ _id: req.body.product_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "product_id bo'yicha ma'lumot topilmadi",
      });
    }
    if (
      req.body.tag_id &&
      (!mongoose.isValidObjectId(req.body.tag_id) || !(await Tag.exists({ _id: req.body.tag_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "tag_id bo'yicha ma'lumot topilmadi",
      });
    }
    const newProductTag = await ProductTag.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Mahsulot tegi muvaffaqiyatli qo'shildi",
      productTag: newProductTag,
    });
  } catch (error) {
    console.error("Mahsulot tegi qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Mahsulot tegi qo'shishda xatolik yuz berdi",
    });
  }
};

const getProductTags = async (req, res) => {
  try {
    const items = await ProductTag.find({})
      .populate("product_id")
      .populate("tag_id");
    return res.json({
      success: true,
      message: "Barcha mahsulot teglari ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Mahsulot teglari olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot teglari olishda xatolik yuz berdi",
    });
  }
};

const getProductTagById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await ProductTag.findById(id)
      .populate("product_id")
      .populate("tag_id");
    if (!item) {
      return res.status(404).json({ success: false, message: "Mahsulot tegi topilmadi" });
    }
    return res.json({ success: true, message: "Mahsulot tegi topildi", productTag: item });
  } catch (error) {
    console.error("Mahsulot tegi olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot tegi olishda xatolik yuz berdi",
    });
  }
};

const updateProductTag = async (req, res) => {
  try {
    const { error: validationError, value } = updateProductTagValidationSchema.validate(req.body, {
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
      req.body.product_id &&
      (!mongoose.isValidObjectId(req.body.product_id) || !(await Product.exists({ _id: req.body.product_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "product_id bo'yicha ma'lumot topilmadi",
      });
    }
    if (
      req.body.tag_id &&
      (!mongoose.isValidObjectId(req.body.tag_id) || !(await Tag.exists({ _id: req.body.tag_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "tag_id bo'yicha ma'lumot topilmadi",
      });
    }
    const updated = await ProductTag.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Mahsulot tegi topilmadi" });
    }
    return res.json({
      success: true,
      message: "Mahsulot tegi muvaffaqiyatli yangilandi",
      updatedProductTag: updated,
    });
  } catch (error) {
    console.error("Mahsulot tegi yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Mahsulot tegi yangilashda xatolik yuz berdi",
    });
  }
};

const deleteProductTag = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await ProductTag.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Mahsulot tegi topilmadi" });
    }
    return res.json({
      success: true,
      message: "Mahsulot tegi muvaffaqiyatli o'chirildi",
      deletedProductTag: deleted,
    });
  } catch (error) {
    console.error("Mahsulot tegi o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot tegi o'chirishda xatolik yuz berdi",
    });
  }
};

const getProductTagsByProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await ProductTag.find({ product_id: productId })
      .populate("product_id")
      .populate("tag_id");
    return res.json({ success: true, message: "Mahsulot teglarini olish", innerData: items });
  } catch (error) {
    console.error("Mahsulot teglarini olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot teglarini olish vaqtida xatolik yuz berdi",
    });
  }
};

const getProductTagsByTag = async (req, res) => {
  try {
    const { tagId } = req.params;
    if (!mongoose.isValidObjectId(tagId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await ProductTag.find({ tag_id: tagId })
      .populate("product_id")
      .populate("tag_id");
    return res.json({ success: true, message: "Teg bo'yicha mahsulotlarni olish", innerData: items });
  } catch (error) {
    console.error("Teg bo'yicha mahsulotlarni olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Teg bo'yicha mahsulotlarni olish vaqtida xatolik yuz berdi",
    });
  }
};

const searchProductTag = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const [matchedProducts, matchedTags] = await Promise.all([
      Product.find({
        $or: [
          { name: { $regex: safeQuery, $options: "i" } },
          { description: { $regex: safeQuery, $options: "i" } },
        ],
      }).select("_id"),
      Tag.find({
        name: { $regex: safeQuery, $options: "i" },
      }).select("_id"),
    ]);

    const filters = [
      { product_id: { $in: matchedProducts.map((item) => item._id) } },
      { tag_id: { $in: matchedTags.map((item) => item._id) } },
    ];
    if (mongoose.isValidObjectId(query)) {
      filters.push({ product_id: query }, { tag_id: query });
    }

    const result = await ProductTag.find({ $or: filters })
      .populate("product_id")
      .populate("tag_id");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday mahsulot tegi topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Mahsulot tegi qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot tegi qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createProductTag,
  getProductTags,
  getProductTagById,
  updateProductTag,
  deleteProductTag,
  getProductTagsByProduct,
  getProductTagsByTag,
  searchProductTag,
};
