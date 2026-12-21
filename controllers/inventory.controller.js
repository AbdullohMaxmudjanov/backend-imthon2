const mongoose = require("mongoose");
const { Inventory } = require("../model/inventorySchema");
const { Product } = require("../model/productSchema");
const { Warehouse } = require("../model/warehouseSchema");
const { inventoryValidationSchema, updateInventoryValidationSchema } = require("../validation/inventoryValidation");

const createInventory = async (req, res) => {
  try {
    const { error: validationError, value } = inventoryValidationSchema.validate(req.body, {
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
      req.body.warehouse_id &&
      (!mongoose.isValidObjectId(req.body.warehouse_id) || !(await Warehouse.exists({ _id: req.body.warehouse_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "warehouse_id bo'yicha ma'lumot topilmadi",
      });
    }
    const newInventory = await Inventory.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Zaxira muvaffaqiyatli qo'shildi",
      inventory: newInventory,
    });
  } catch (error) {
    console.error("Zaxira qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Zaxira qo'shishda xatolik yuz berdi",
    });
  }
};

const getInventories = async (req, res) => {
  try {
    const items = await Inventory.find({})
      .populate("product_id")
      .populate("warehouse_id");
    return res.json({
      success: true,
      message: "Barcha zaxiralar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Zaxiralar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Zaxiralar olishda xatolik yuz berdi",
    });
  }
};

const getInventoryById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Inventory.findById(id)
      .populate("product_id")
      .populate("warehouse_id");
    if (!item) {
      return res.status(404).json({ success: false, message: "Zaxira topilmadi" });
    }
    return res.json({ success: true, message: "Zaxira topildi", inventory: item });
  } catch (error) {
    console.error("Zaxira olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Zaxira olishda xatolik yuz berdi",
    });
  }
};

const updateInventory = async (req, res) => {
  try {
    const { error: validationError, value } = updateInventoryValidationSchema.validate(req.body, {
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
      req.body.warehouse_id &&
      (!mongoose.isValidObjectId(req.body.warehouse_id) || !(await Warehouse.exists({ _id: req.body.warehouse_id })))
    ) {
      return res.status(400).json({
        success: false,
        message: "warehouse_id bo'yicha ma'lumot topilmadi",
      });
    }
    req.body.updated_at = new Date();
    const updated = await Inventory.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Zaxira topilmadi" });
    }
    return res.json({
      success: true,
      message: "Zaxira muvaffaqiyatli yangilandi",
      updatedInventory: updated,
    });
  } catch (error) {
    console.error("Zaxira yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Zaxira yangilashda xatolik yuz berdi",
    });
  }
};

const deleteInventory = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Inventory.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Zaxira topilmadi" });
    }
    return res.json({
      success: true,
      message: "Zaxira muvaffaqiyatli o'chirildi",
      deletedInventory: deleted,
    });
  } catch (error) {
    console.error("Zaxira o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Zaxira o'chirishda xatolik yuz berdi",
    });
  }
};

const getInventoriesByProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await Inventory.find({ product_id: productId })
      .populate("product_id")
      .populate("warehouse_id");
    return res.json({ success: true, message: "Mahsulot zaxirasini omborlar bo'yicha olish", innerData: items });
  } catch (error) {
    console.error("Mahsulot zaxirasini omborlar bo'yicha olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Mahsulot zaxirasini omborlar bo'yicha olish vaqtida xatolik yuz berdi",
    });
  }
};

const getInventoriesByWarehouse = async (req, res) => {
  try {
    const { warehouseId } = req.params;
    if (!mongoose.isValidObjectId(warehouseId)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const items = await Inventory.find({ warehouse_id: warehouseId })
      .populate("product_id")
      .populate("warehouse_id");
    return res.json({ success: true, message: "Ombordagi zaxiralarni olish", innerData: items });
  } catch (error) {
    console.error("Ombordagi zaxiralarni olish vaqtida xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Ombordagi zaxiralarni olish vaqtida xatolik yuz berdi",
    });
  }
};

const searchInventory = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const [matchedProducts, matchedWarehouses] = await Promise.all([
      Product.find({
        $or: [
          { name: { $regex: safeQuery, $options: "i" } },
          { description: { $regex: safeQuery, $options: "i" } },
        ],
      }).select("_id"),
      Warehouse.find({
        $or: [
          { name: { $regex: safeQuery, $options: "i" } },
          { city: { $regex: safeQuery, $options: "i" } },
        ],
      }).select("_id"),
    ]);

    const filters = [
      { product_id: { $in: matchedProducts.map((item) => item._id) } },
      { warehouse_id: { $in: matchedWarehouses.map((item) => item._id) } },
    ];
    if (mongoose.isValidObjectId(query)) {
      filters.push({ product_id: query }, { warehouse_id: query });
    }

    const result = await Inventory.find({ $or: filters })
      .populate("product_id")
      .populate("warehouse_id");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday zaxira topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Zaxira qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Zaxira qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createInventory,
  getInventories,
  getInventoryById,
  updateInventory,
  deleteInventory,
  getInventoriesByProduct,
  getInventoriesByWarehouse,
  searchInventory,
};
