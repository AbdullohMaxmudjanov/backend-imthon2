const mongoose = require("mongoose");
const { OrderItem } = require("../model/orderItemSchema");
const { Order } = require("../model/orderSchema");
const { Product } = require("../model/productSchema");
const { orderItemValidationSchema, updateOrderItemValidationSchema } = require("../validation/orderItemValidation");

const createOrderItem = async (req, res) => {
  try {
    const { error: validationError, value } = orderItemValidationSchema.validate(req.body, {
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
      req.body.order_id &&
      (!mongoose.isValidObjectId(req.body.order_id) || !(await Order.exists({ _id: req.body.order_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "order_id bo'yicha ma'lumot topilmadi",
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
    const newOrderItem = await OrderItem.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Buyurtma elementi muvaffaqiyatli qo'shildi",
      orderItem: newOrderItem,
    });
  } catch (error) {
    console.error("Buyurtma elementi qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Buyurtma elementi qo'shishda xatolik yuz berdi",
    });
  }
};

const getOrderItems = async (req, res) => {
  try {
    const items = await OrderItem.find({})
      .populate("order_id")
      .populate("product_id");
    return res.json({
      success: true,
      message: "Barcha buyurtma elementlari ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Buyurtma elementlari olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Buyurtma elementlari olishda xatolik yuz berdi",
    });
  }
};

const getOrderItemById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await OrderItem.findById(id)
      .populate("order_id")
      .populate("product_id");
    if (!item) {
      return res.status(404).json({ success: false, message: "Buyurtma elementi topilmadi" });
    }
    return res.json({ success: true, message: "Buyurtma elementi topildi", orderItem: item });
  } catch (error) {
    console.error("Buyurtma elementi olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Buyurtma elementi olishda xatolik yuz berdi",
    });
  }
};

const updateOrderItem = async (req, res) => {
  try {
    const { error: validationError, value } = updateOrderItemValidationSchema.validate(req.body, {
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
      req.body.order_id &&
      (!mongoose.isValidObjectId(req.body.order_id) || !(await Order.exists({ _id: req.body.order_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "order_id bo'yicha ma'lumot topilmadi",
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
    const updated = await OrderItem.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Buyurtma elementi topilmadi" });
    }
    return res.json({
      success: true,
      message: "Buyurtma elementi muvaffaqiyatli yangilandi",
      updatedOrderItem: updated,
    });
  } catch (error) {
    console.error("Buyurtma elementi yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Buyurtma elementi yangilashda xatolik yuz berdi",
    });
  }
};

const deleteOrderItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await OrderItem.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Buyurtma elementi topilmadi" });
    }
    return res.json({
      success: true,
      message: "Buyurtma elementi muvaffaqiyatli o'chirildi",
      deletedOrderItem: deleted,
    });
  } catch (error) {
    console.error("Buyurtma elementi o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Buyurtma elementi o'chirishda xatolik yuz berdi",
    });
  }
};

const getOrderItemsByOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!mongoose.isValidObjectId(orderId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await OrderItem.find({ order_id: orderId })
      .populate("order_id")
      .populate("product_id");
    return res.json({ success: true, message: "Buyurtma bo'yicha elementlarni olish", innerData: items });
  } catch (error) {
    console.error("Buyurtma bo'yicha elementlarni olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Buyurtma bo'yicha elementlarni olish vaqtida xatolik yuz berdi",
    });
  }
};

const getOrderItemsByProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await OrderItem.find({ product_id: productId })
      .populate("order_id")
      .populate("product_id");
    return res.json({ success: true, message: "Mahsulot bo'yicha elementlarni olish", innerData: items });
  } catch (error) {
    console.error("Mahsulot bo'yicha elementlarni olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot bo'yicha elementlarni olish vaqtida xatolik yuz berdi",
    });
  }
};

const searchOrderItem = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matchedProducts = await Product.find({
      $or: [
        { name: { $regex: safeQuery, $options: "i" } },
        { description: { $regex: safeQuery, $options: "i" } },
      ],
    }).select("_id");

    const filters = [
      { product_id: { $in: matchedProducts.map((item) => item._id) } },
    ];
    if (mongoose.isValidObjectId(query)) {
      filters.push({ order_id: query }, { product_id: query });
    }

    const result = await OrderItem.find({ $or: filters })
      .populate("order_id")
      .populate("product_id");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday buyurtma elementi topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Buyurtma elementi qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Buyurtma elementi qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createOrderItem,
  getOrderItems,
  getOrderItemById,
  updateOrderItem,
  deleteOrderItem,
  getOrderItemsByOrder,
  getOrderItemsByProduct,
  searchOrderItem,
};
