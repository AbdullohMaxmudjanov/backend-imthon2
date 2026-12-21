const mongoose = require("mongoose");
const { Warehouse } = require("../model/warehouseSchema");
const { updateWarehouseValidationSchema, warehouseValidationSchema } = require("../validation/warehouseValidation");

const createWarehouse = async (req, res) => {
  try {
    const { error: validationError, value } = warehouseValidationSchema.validate(req.body, {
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

    const newWarehouse = await Warehouse.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Tavar muvaffaqiyatli qo'shildi",
      warehouse: newWarehouse,
    });
  } catch (error) {
    console.error("Tavar qo'shishda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Tavar qo'shishda xatolik yuz berdi",
    });
  }
};

const getWarehouses = async (req, res) => {
  try {
    const items = await Warehouse.find({});
    return res.json({
      success: true,
      message: "Barcha tavarlar ro'yxati",
      innerData: items,
    });
  } catch (error) {
    console.error("Tavar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Tavar olishda xatolik yuz berdi",
    });
  }
};

const getWarehouseById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const item = await Warehouse.findById(id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Tavar topilmadi" });
    }
    return res.json({ success: true, message: "Tavar topildi", warehouse: item });
  } catch (error) {
    console.error("Tavar olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Tavar olishda xatolik yuz berdi",
    });
  }
};

const updateWarehouse = async (req, res) => {
  try {
    const { error: validationError, value } = updateWarehouseValidationSchema.validate(req.body, {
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
    const updated = await Warehouse.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Tavar topilmadi" });
    }
    return res.json({
      success: true,
      message: "Tavr muvaffaqiyatli yangilandi",
      updatedWarehouse: updated,
    });
  } catch (error) {
    console.error("Tavar yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Tavar yangilashda xatolik yuz berdi",
    });
  }
};

const deleteWarehouse = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deleted = await Warehouse.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Tavar topilmadi" });
    }
    return res.json({
      success: true,
      message: "Tavar muvaffaqiyatli o'chirildi",
      deletedWarehouse: deleted,
    });
  } catch (error) {
    console.error("Tavar o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Tavar o'chirishda xatolik yuz berdi",
    });
  }
};

const searchWarehouse = async (req, res) => {
  try {
    const rawQuery = req.query.query ?? req.params.name;
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    if (!query) {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const result = await Warehouse.find({
      $or: [
        { name: { $regex: safeQuery, $options: "i" } },
        { city: { $regex: safeQuery, $options: "i" } },
      ],
    });
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday Tavar topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Tavar qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Tavar qidirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  createWarehouse,
  getWarehouses,
  getWarehouseById,
  updateWarehouse,
  deleteWarehouse,
  searchWarehouse,
};
