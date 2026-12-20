const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../model/userSchema");
const { loginValidationSchema, updateUserValidationSchema, userValidationSchema } = require("../validation/userValidation");

const postRegister = async (req, res) => {
  try {
    const { error: validationError, value } = userValidationSchema.validate(req.body, {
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

    const { password, ...rest } = req.body;

    const existingUser = await User.findOne({ email: rest.email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Bu email bilan ro'yxatdan o'tgan foydalanuvchi mavjud",
      });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const newUser = await User.create({ ...rest, password_hash });

    const user = newUser.toObject();
    delete user.password_hash;
    return res.status(201).json({
      success: true,
      message: "Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi",
      user,
    });
  } catch (error) {
    console.error("Serverda xatolik: Ro'yxatdan o'tishda xato yuz berdi:", error);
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
      message: "Serverda xatolik: Ro'yxatdan o'tishda xato yuz berdi",
    });
  }
};

const postLogin = async (req, res) => {
  try {
    const { error: validationError, value } = loginValidationSchema.validate(req.body, {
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

    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "Email yoki parol noto'g'ri" });
    }
    if (!user.is_active) {
      return res.status(403).json({ success: false, message: "Akkaunt faol emas" });
    }
    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: "Email yoki parol noto'g'ri" });
    }
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );
    return res.json({ success: true, message: "Token", token });
  } catch (error) {
    console.error("Serverda xatolik: Tizimga kirishda xato yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Tizimga kirishda xato yuz berdi",
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password_hash");
    return res.json({
      success: true,
      message: "Barcha foydalanuvchilar ro'yxati",
      innerData: users,
    });
  } catch (error) {
    console.error("Foydalanuvchilarni olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Foydalanuvchilarni olishda xatolik yuz berdi",
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const user = await User.findById(id).select("-password_hash");
    if (!user) {
      return res.status(404).json({ success: false, message: "Foydalanuvchi topilmadi" });
    }
    return res.json({ success: true, message: "Foydalanuvchi topildi", user });
  } catch (error) {
    console.error("Foydalanuvchini olishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Foydalanuvchini olishda xatolik yuz berdi",
    });
  }
};

const searchUser = async (req, res) => {
  try {
    const query = req.params.name;
    if (!query || typeof query !== "string") {
      return res.status(400).json({ success: false, message: "Noto'g'ri qidiruv so'rovi" });
    }
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const result = await User.find({
      $or: [
        { first_name: { $regex: safeQuery, $options: "i" } },
        { last_name: { $regex: safeQuery, $options: "i" } },
        { email: { $regex: safeQuery, $options: "i" } },
      ],
    }).select("-password_hash");
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Bunday foydalanuvchi topilmadi" });
    }
    return res.json({ success: true, result });
  } catch (error) {
    console.error("Foydalanuvchini qidirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Foydalanuvchini qidirishda xatolik yuz berdi",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { error: validationError, value } = updateUserValidationSchema.validate(req.body, {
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
    const { password, ...updateData } = req.body;
    if (password) {
      updateData.password_hash = await bcrypt.hash(password, 10);
    }
    const updatedUser = await User.findByIdAndUpdate(id, updateData, {
      returnDocument: "after",
      runValidators: true,
    }).select("-password_hash");
    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "Foydalanuvchi topilmadi" });
    }
    return res.json({
      success: true,
      message: "Foydalanuvchi muvaffaqiyatli yangilandi",
      updatedUser,
    });
  } catch (error) {
    console.error("Foydalanuvchini yangilashda xatolik yuz berdi:", error);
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
      message: "Serverda xatolik: Foydalanuvchini yangilashda xatolik yuz berdi",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Noto'g'ri ID formati" });
    }
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ success: false, message: "Foydalanuvchi topilmadi" });
    }
    const data = deletedUser.toObject();
    delete data.password_hash;
    return res.json({
      success: true,
      message: "Foydalanuvchi muvaffaqiyatli o'chirildi",
      deletedUser: data,
    });
  } catch (error) {
    console.error("Foydalanuvchini o'chirishda xatolik yuz berdi:", error);
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Foydalanuvchini o'chirishda xatolik yuz berdi",
    });
  }
};

module.exports = {
  postRegister,
  postLogin,
  getUsers,
  getUserById,
  searchUser,
  updateUser,
  deleteUser,
};
