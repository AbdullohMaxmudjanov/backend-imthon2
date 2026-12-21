const mongoose = require("mongoose");
const { Product } = require("../model/productSchema");
const { Category } = require("../model/categorySchema");
const { Brand } = require("../model/brandSchema");
const { productValidationSchema, updateProductValidationSchema } = require("../validation/productValidation");

const createProduct = async (req, res) => {
  try {
    const { error: validationError, value } = productValidationSchema.validate(req.body, {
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
      req.body.category_id &&
      (!mongoose.isValidObjectId(req.body.category_id) || !(await Category.exists({ _id: req.body.category_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "category_id bo'yicha ma'lumot topilmadi",
      });
    }
    if (
      req.body.brand_id &&
      (!mongoose.isValidObjectId(req.body.brand_id) || !(await Brand.exists({ _id: req.body.brand_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "brand_id bo'yicha ma'lumot topilmadi",
      });
    }
    const newProduct = await Product.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Mahsulot muvaffaqiyatli qo'shildi",
      product: newProduct,
    });
  } catch (error) {
    console.error("Mahsulot qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Mahsulot qo'shishda xatolik yuz berdi",
    });
  }
};

const getProducts = async (req, res) => {
  try {
    const items = await Product.find({})
      .populate("category_id")
      .populate("brand_id");
    return res.json({
      success: true,
      message: "Barcha mahsulotlar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Mahsulotlar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulotlar olishda xatolik yuz berdi",
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Product.findById(id)
      .populate("category_id")
      .populate("brand_id");
    if (!item) {
      return res.status(404).json({ success: false, message: "Mahsulot topilmadi" });
    }
    return res.json({ success: true, message: "Mahsulot topildi", product: item });
  } catch (error) {
    console.error("Mahsulot olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot olishda xatolik yuz berdi",
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { error: validationError, value } = updateProductValidationSchema.validate(req.body, {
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
      req.body.category_id &&
      (!mongoose.isValidObjectId(req.body.category_id) || !(await Category.exists({ _id: req.body.category_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "category_id bo'yicha ma'lumot topilmadi",
      });
    }
    if (
      req.body.brand_id &&
      (!mongoose.isValidObjectId(req.body.brand_id) || !(await Brand.exists({ _id: req.body.brand_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "brand_id bo'yicha ma'lumot topilmadi",
      });
    }
    const updated = await Product.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Mahsulot topilmadi" });
    }
    return res.json({
      success: true,
      message: "Mahsulot muvaffaqiyatli yangilandi",
      updatedProduct: updated,
    });
  } catch (error) {
    console.error("Mahsulot yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Mahsulot yangilashda xatolik yuz berdi",
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Mahsulot topilmadi" });
    }
    return res.json({
      success: true,
      message: "Mahsulot muvaffaqiyatli o'chirildi",
      deletedProduct: deleted,
    });
  } catch (error) {
    console.error("Mahsulot o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot o'chirishda xatolik yuz berdi",
    });
  }
};

const searchProduct = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const result = await Product.find({
      $or: [
        { name: { $regex: safeQuery, $options: "i" } },
        { description: { $regex: safeQuery, $options: "i" } },
      ],
    })
      .populate("category_id")
      .populate("brand_id");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday mahsulot topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Mahsulot qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot qidirishda xatolik yuz berdi",
    });
  }
};

const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    if (!mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await Product.find({ category_id: categoryId })
      .populate("category_id")
      .populate("brand_id");
    return res.json({ success: true, message: "Kategoriya bo'yicha mahsulotlarni olish", innerData: items });
  } catch (error) {
    console.error("Kategoriya bo'yicha mahsulotlarni olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Kategoriya bo'yicha mahsulotlarni olish vaqtida xatolik yuz berdi",
    });
  }
};

const getProductsByBrand = async (req, res) => {
  try {
    const { brandId } = req.params;
    if (!mongoose.isValidObjectId(brandId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await Product.find({ brand_id: brandId })
      .populate("category_id")
      .populate("brand_id");
    return res.json({ success: true, message: "Brend bo'yicha mahsulotlarni olish", innerData: items });
  } catch (error) {
    console.error("Brend bo'yicha mahsulotlarni olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Brend bo'yicha mahsulotlarni olish vaqtida xatolik yuz berdi",
    });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProduct,
  getProductsByCategory,
  getProductsByBrand,
};
