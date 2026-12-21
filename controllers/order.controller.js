const mongoose = require("mongoose");
const { Order } = require("../model/orderSchema");
const { User } = require("../model/userSchema");
const { Address } = require("../model/addressSchema");
const { Coupon } = require("../model/couponSchema");
const { orderValidationSchema, updateOrderValidationSchema } = require("../validation/orderValidation");

const createOrder = async (req, res) => {
  try {
    const { error: validationError, value } = orderValidationSchema.validate(req.body, {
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
      req.body.address_id &&
      (!mongoose.isValidObjectId(req.body.address_id) || !(await Address.exists({ _id: req.body.address_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "address_id bo'yicha ma'lumot topilmadi",
      });
    }
    if (
      req.body.coupon_id &&
      (!mongoose.isValidObjectId(req.body.coupon_id) || !(await Coupon.exists({ _id: req.body.coupon_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "coupon_id bo'yicha ma'lumot topilmadi",
      });
    }
    const newOrder = await Order.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Buyurtma muvaffaqiyatli qo'shildi",
      order: newOrder,
    });
  } catch (error) {
    console.error("Buyurtma qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Buyurtma qo'shishda xatolik yuz berdi",
    });
  }
};

const getOrders = async (req, res) => {
  try {
    const items = await Order.find({})
      .populate("user_id", "-password_hash")
      .populate("address_id")
      .populate("coupon_id");
    return res.json({
      success: true,
      message: "Barcha buyurtmalar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Buyurtmalar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Buyurtmalar olishda xatolik yuz berdi",
    });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Order.findById(id)
      .populate("user_id", "-password_hash")
      .populate("address_id")
      .populate("coupon_id");
    if (!item) {
      return res.status(404).json({ success: false, message: "Buyurtma topilmadi" });
    }
    return res.json({ success: true, message: "Buyurtma topildi", order: item });
  } catch (error) {
    console.error("Buyurtma olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Buyurtma olishda xatolik yuz berdi",
    });
  }
};

const updateOrder = async (req, res) => {
  try {
    const { error: validationError, value } = updateOrderValidationSchema.validate(req.body, {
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
      req.body.address_id &&
      (!mongoose.isValidObjectId(req.body.address_id) || !(await Address.exists({ _id: req.body.address_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "address_id bo'yicha ma'lumot topilmadi",
      });
    }
    if (
      req.body.coupon_id &&
      (!mongoose.isValidObjectId(req.body.coupon_id) || !(await Coupon.exists({ _id: req.body.coupon_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "coupon_id bo'yicha ma'lumot topilmadi",
      });
    }
    const updated = await Order.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Buyurtma topilmadi" });
    }
    return res.json({
      success: true,
      message: "Buyurtma muvaffaqiyatli yangilandi",
      updatedOrder: updated,
    });
  } catch (error) {
    console.error("Buyurtma yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Buyurtma yangilashda xatolik yuz berdi",
    });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Order.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Buyurtma topilmadi" });
    }
    return res.json({
      success: true,
      message: "Buyurtma muvaffaqiyatli o'chirildi",
      deletedOrder: deleted,
    });
  } catch (error) {
    console.error("Buyurtma o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Buyurtma o'chirishda xatolik yuz berdi",
    });
  }
};

const getOrdersByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await Order.find({ user_id: userId })
      .populate("user_id", "-password_hash")
      .populate("address_id")
      .populate("coupon_id");
    return res.json({ success: true, message: "Foydalanuvchining buyurtmalarini olish", innerData: items });
  } catch (error) {
    console.error("Foydalanuvchining buyurtmalarini olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Foydalanuvchining buyurtmalarini olish vaqtida xatolik yuz berdi",
    });
  }
};

const searchOrder = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const [matchedUsers, matchedAddresses, matchedCoupons] = await Promise.all([
      User.find({
        $or: [
          { first_name: { $regex: safeQuery, $options: "i" } },
          { last_name: { $regex: safeQuery, $options: "i" } },
          { email: { $regex: safeQuery, $options: "i" } },
        ],
      }).select("_id"),
      Address.find({
        $or: [
          { city: { $regex: safeQuery, $options: "i" } },
          { district: { $regex: safeQuery, $options: "i" } },
          { street: { $regex: safeQuery, $options: "i" } },
        ],
      }).select("_id"),
      Coupon.find({
        code: { $regex: safeQuery, $options: "i" },
      }).select("_id"),
    ]);

    const filters = [
      { status: { $regex: safeQuery, $options: "i" } },
      { user_id: { $in: matchedUsers.map((item) => item._id) } },
      { address_id: { $in: matchedAddresses.map((item) => item._id) } },
      { coupon_id: { $in: matchedCoupons.map((item) => item._id) } },
    ];
    if (mongoose.isValidObjectId(query)) {
      filters.push({ user_id: query }, { address_id: query }, { coupon_id: query });
    }

    const result = await Order.find({ $or: filters })
      .populate("user_id", "-password_hash")
      .populate("address_id")
      .populate("coupon_id");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday buyurtma topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Buyurtma qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Buyurtma qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  getOrdersByUser,
  searchOrder,
};
