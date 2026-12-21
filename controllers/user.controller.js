const mongoose = require("mongoose");
const { User } = require("../model/userSchema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { normalizeBirthDate, BIRTH_DATE_MESSAGE } = require("../utils/date");

const postRegister = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      phone_number, 
      password,
      birth_date,
      is_active 
    } = req.body;

    if (birth_date !== undefined && birth_date !== null && birth_date !== "" && !normalizeBirthDate(birth_date)) {
      return res.status(400).json({ success: false, message: BIRTH_DATE_MESSAGE });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Bu email bilan ro'yxatdan o'tgan foydalanuvchi mavjud",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      first_name,
      last_name,
      email,
      phone_number,
      password_hash: hashedPassword,
      birth_date: normalizeBirthDate(birth_date),
      is_active,
    });
    await newUser.save();
    return res.status(201).json({
      success: true,
      message: "Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi",
      user: {
        _id: newUser._id,
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Foydalanuvchi ro'yxatdan o'tishda xatolik:", error);
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || error.keyValue || {})[0] || "field";
      return res.status(409).json({
        success: false,
        message: `Bu ${field} bilan foydalanuvchi allaqachon mavjud`,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Serverda xatolik: Ro'yxatdan o'tishda xato yuz berdi",
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password_hash");
    res.json({
      success: true,
      message: "barcha foydalanuvchi  ro'yxatga olingan",
      innerData: users,
    });
  } catch (error) {
    console.error("Error fetching users", error);
    res.status(500).json({
      success: false,
      message: "Serverda xatosi : foydalanuvchi  o'tish xato yuz berdi",
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const user = await User.findById(userId).select("-password_hash");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User found", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const deletedUser = await User.findByIdAndDelete(userId);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    const deletedUserData = deletedUser.toObject();
    delete deletedUserData.password_hash;
    res.json({ message: "user deleted succsessfuly", deletedUser: deletedUserData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "INternal Server Error" });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }
    const { 
      first_name,
      last_name, email,
      phone_number,
      password,
      birth_date,
      is_active
    } = req.body;

    if (birth_date !== undefined && birth_date !== null && birth_date !== "" && !normalizeBirthDate(birth_date)) {
      return res.status(400).json({ success: false, message: BIRTH_DATE_MESSAGE });
    }

    const updateData = {
      first_name,
      last_name,
      email,
      phone_number,
      birth_date: normalizeBirthDate(birth_date),
      is_active,
    };

    if (password) {
      updateData.password_hash = await bcrypt.hash(password, 10);
    }

    Object.keys(updateData).forEach((key) => {
      if (updateData[key] === undefined) delete updateData[key];
    });

    const updatedUser = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select("-password_hash");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User updated successfully", updatedUser });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || error.keyValue || {})[0] || "field";
      return res.status(409).json({
        success: false,
        message: `Bu ${field} bilan foydalanuvchi allaqachon mavjud`,
      });
    }
    res.status(500).json({ message: "Internal server error" });
  }
};

const searchUser = async (req, res) => {
  try {
    const query = req.query.query || req.params.name;

    if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "Invalid search query." });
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
      return res.status(404).json({ message: "Bunday foydalanuvchi topilmadi" });
    }

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Email is invalid",
      });
    }
    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "email  or password invalid",
      });
    }
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );
    return res.json({
      message: "Token",
      token: token,
    });
  } catch (error) {
    console.error("Login xatosi:", error);
    return res.status(500).json({
      success: false,
      message: "Server error : AN error occured during the login procces. ",
    });
  }
};

module.exports = {
  postRegister,
  getUsers,
  getUserById,
  deleteUser,
  updateUser,
  searchUser,
  postLogin,
};
