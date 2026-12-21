const mongoose = require("mongoose");
const { Review } = require("../model/reviewSchema");
const { User } = require("../model/userSchema");
const { Product } = require("../model/productSchema");
const { reviewValidationSchema, updateReviewValidationSchema } = require("../validation/reviewValidation");

const createReview = async (req, res) => {
  try {
    const { error: validationError, value } = reviewValidationSchema.validate(req.body, {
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
    if (
      req.body.product_id &&
      (!mongoose.isValidObjectId(req.body.product_id) || !(await Product.exists({ _id: req.body.product_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "product_id bo'yicha ma'lumot topilmadi",
      });
    }
    const newReview = await Review.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Sharh muvaffaqiyatli qo'shildi",
      review: newReview,
    });
  } catch (error) {
    console.error("Sharh qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Sharh qo'shishda xatolik yuz berdi",
    });
  }
};

const getReviews = async (req, res) => {
  try {
    const items = await Review.find({})
      .populate("user_id", "-password_hash")
      .populate("product_id");
    return res.json({
      success: true,
      message: "Barcha sharhlar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Sharhlar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Sharhlar olishda xatolik yuz berdi",
    });
  }
};

const getReviewById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Review.findById(id)
      .populate("user_id", "-password_hash")
      .populate("product_id");
    if (!item) {
      return res.status(404).json({ success: false, message: "Sharh topilmadi" });
    }
    return res.json({ success: true, message: "Sharh topildi", review: item });
  } catch (error) {
    console.error("Sharh olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Sharh olishda xatolik yuz berdi",
    });
  }
};

const updateReview = async (req, res) => {
  try {
    const { error: validationError, value } = updateReviewValidationSchema.validate(req.body, {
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
    if (
      req.body.product_id &&
      (!mongoose.isValidObjectId(req.body.product_id) || !(await Product.exists({ _id: req.body.product_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "product_id bo'yicha ma'lumot topilmadi",
      });
    }
    const updated = await Review.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Sharh topilmadi" });
    }
    return res.json({
      success: true,
      message: "Sharh muvaffaqiyatli yangilandi",
      updatedReview: updated,
    });
  } catch (error) {
    console.error("Sharh yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Sharh yangilashda xatolik yuz berdi",
    });
  }
};

const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Review.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Sharh topilmadi" });
    }
    return res.json({
      success: true,
      message: "Sharh muvaffaqiyatli o'chirildi",
      deletedReview: deleted,
    });
  } catch (error) {
    console.error("Sharh o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Sharh o'chirishda xatolik yuz berdi",
    });
  }
};

const getReviewsByProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await Review.find({ product_id: productId })
      .populate("user_id", "-password_hash")
      .populate("product_id");
    return res.json({ success: true, message: "Mahsulot sharhlarini olish", innerData: items });
  } catch (error) {
    console.error("Mahsulot sharhlarini olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot sharhlarini olish vaqtida xatolik yuz berdi",
    });
  }
};

const getReviewsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await Review.find({ user_id: userId })
      .populate("user_id", "-password_hash")
      .populate("product_id");
    return res.json({ success: true, message: "Foydalanuvchi sharhlarini olish", innerData: items });
  } catch (error) {
    console.error("Foydalanuvchi sharhlarini olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Foydalanuvchi sharhlarini olish vaqtida xatolik yuz berdi",
    });
  }
};

const searchReview = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const [matchedUsers, matchedProducts] = await Promise.all([
      User.find({
        $or: [
          { first_name: { $regex: safeQuery, $options: "i" } },
          { last_name: { $regex: safeQuery, $options: "i" } },
          { email: { $regex: safeQuery, $options: "i" } },
        ],
      }).select("_id"),
      Product.find({
        $or: [
          { name: { $regex: safeQuery, $options: "i" } },
          { description: { $regex: safeQuery, $options: "i" } },
        ],
      }).select("_id"),
    ]);

    const filters = [
      { comment: { $regex: safeQuery, $options: "i" } },
      { user_id: { $in: matchedUsers.map((item) => item._id) } },
      { product_id: { $in: matchedProducts.map((item) => item._id) } },
    ];
    if (mongoose.isValidObjectId(query)) {
      filters.push({ user_id: query }, { product_id: query });
    }

    const result = await Review.find({ $or: filters })
      .populate("user_id", "-password_hash")
      .populate("product_id");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday sharh topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Sharh qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Sharh qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
  getReviewsByProduct,
  getReviewsByUser,
  searchReview,
};
