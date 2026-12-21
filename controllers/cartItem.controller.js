const mongoose = require("mongoose");
const { CartItem } = require("../model/cartItemSchema");
const { User } = require("../model/userSchema");
const { Product } = require("../model/productSchema");
const { cartItemValidationSchema, updateCartItemValidationSchema } = require("../validation/cartItemValidation");

const createCartItem = async (req, res) => {
  try {
    const { error: validationError, value } = cartItemValidationSchema.validate(req.body, {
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
    const newCartItem = await CartItem.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Savat elementi muvaffaqiyatli qo'shildi",
      cartItem: newCartItem,
    });
  } catch (error) {
    console.error("Savat elementi qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Savat elementi qo'shishda xatolik yuz berdi",
    });
  }
};

const getCartItems = async (req, res) => {
  try {
    const items = await CartItem.find({})
      .populate("user_id", "-password_hash")
      .populate("product_id");
    return res.json({
      success: true,
      message: "Barcha savat elementlari ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Savat elementlari olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Savat elementlari olishda xatolik yuz berdi",
    });
  }
};

const getCartItemById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await CartItem.findById(id)
      .populate("user_id", "-password_hash")
      .populate("product_id");
    if (!item) {
      return res.status(404).json({ success: false, message: "Savat elementi topilmadi" });
    }
    return res.json({ success: true, message: "Savat elementi topildi", cartItem: item });
  } catch (error) {
    console.error("Savat elementi olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Savat elementi olishda xatolik yuz berdi",
    });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { error: validationError, value } = updateCartItemValidationSchema.validate(req.body, {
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
    const updated = await CartItem.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Savat elementi topilmadi" });
    }
    return res.json({
      success: true,
      message: "Savat elementi muvaffaqiyatli yangilandi",
      updatedCartItem: updated,
    });
  } catch (error) {
    console.error("Savat elementi yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Savat elementi yangilashda xatolik yuz berdi",
    });
  }
};

const deleteCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await CartItem.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Savat elementi topilmadi" });
    }
    return res.json({
      success: true,
      message: "Savat elementi muvaffaqiyatli o'chirildi",
      deletedCartItem: deleted,
    });
  } catch (error) {
    console.error("Savat elementi o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Savat elementi o'chirishda xatolik yuz berdi",
    });
  }
};

const getCartItemsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await CartItem.find({ user_id: userId })
      .populate("user_id", "-password_hash")
      .populate("product_id");
    return res.json({ success: true, message: "Foydalanuvchi savatini olish", innerData: items });
  } catch (error) {
    console.error("Foydalanuvchi savatini olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Foydalanuvchi savatini olish vaqtida xatolik yuz berdi",
    });
  }
};

const deleteCartItemsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const result = await CartItem.deleteMany({ user_id: userId });
    return res.json({
      success: true,
      message: "Muvaffaqiyatli tozalandi",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error("Foydalanuvchi savatini tozalash vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Foydalanuvchi savatini tozalash vaqtida xatolik yuz berdi",
    });
  }
};

const searchCartItem = async (req, res) => {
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
      { user_id: { $in: matchedUsers.map((item) => item._id) } },
      { product_id: { $in: matchedProducts.map((item) => item._id) } },
    ];
    if (mongoose.isValidObjectId(query)) {
      filters.push({ user_id: query }, { product_id: query });
    }

    const result = await CartItem.find({ $or: filters })
      .populate("user_id", "-password_hash")
      .populate("product_id");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday savat elementi topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Savat elementi qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Savat elementi qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createCartItem,
  getCartItems,
  getCartItemById,
  updateCartItem,
  deleteCartItem,
  getCartItemsByUser,
  deleteCartItemsByUser,
  searchCartItem,
};
