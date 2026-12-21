const { Router } = require("express");
const users = Router();

const {
  postRegister,
  postLogin,
  getUsers,
  getUserById,
  searchUser,
  updateUser,
  deleteUser,
} = require("../controllers/user.controller");

const {
  userValidationSchema,
  updateUserValidationSchema,
  loginValidationSchema,
} = require("../validation/userValidation");

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validatsiya xatosi",
      errors: error.details.map((detail) => detail.message),
    });
  }

  req.body = value;
  next();
};

/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: "Foydalanuvchilar uchun API endpointlari"
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: "Yangi foydalanuvchini ro'yxatdan o'tkazish"
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [first_name, last_name, email, password]
 *             properties:
 *               first_name:
 *                 type: string
 *                 maxLength: 50
 *                 description: "Ismi"
 *               last_name:
 *                 type: string
 *                 maxLength: 50
 *                 description: "Familiyasi"
 *               email:
 *                 type: string
 *                 format: email
 *                 maxLength: 120
 *                 description: "Elektron pochta (yagona)"
 *               phone_number:
 *                 type: string
 *                 maxLength: 20
 *                 description: "Telefon raqami (+998XXXXXXXXX)"
 *               password:
 *                 type: string
 *                 maxLength: 30
 *                 description: "Parol (kamida 8 ta belgi, harf va raqam)"
 *               birth_date:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 example: "2011-08-19"
 *                 description: "Tug'ilgan sana (Date, YYYY-MM-DD)"
 *               is_active:
 *                 type: boolean
 *                 description: "Akkaunt faolmi"
 *     responses:
 *       '201':
 *         description: "Foydalanuvchi ro'yxatdan o'tdi"
 *       '400':
 *         description: "Validatsiya xatosi yoki email allaqachon mavjud"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

users.post("/register", validate(userValidationSchema), postRegister);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: "Tizimga kirish (JWT token olish)"
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: "Elektron pochta"
 *               password:
 *                 type: string
 *                 description: "Parol"
 *     responses:
 *       '200':
 *         description: "Token qaytarildi"
 *       '401':
 *         description: "Email yoki parol noto'g'ri"
 *       '500':
 *         description: "Ichki server xatosi"
 */

users.post("/login", validate(loginValidationSchema), postLogin);

/**
 * @swagger
 * /users/getAll:
 *   get:
 *     summary: "Barcha foydalanuvchilarni olish"
 *     tags: [Users]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

users.get("/getAll", getUsers);

/**
 * @swagger
 * /users/getById/{id}:
 *   get:
 *     summary: "Foydalanuvchini ID bo'yicha olish"
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Foydalanuvchi ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Foydalanuvchi topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Foydalanuvchi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

users.get("/getById/:id", getUserById);

/**
 * @swagger
 * /users/search:
 *   get:
 *     summary: "Foydalanuvchilarni qidirish (query parametr)"
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Qidiruv so'zi (first_name, last_name, email)"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Qidiruv natijalari"
 *       '400':
 *         description: "Noto'g'ri qidiruv so'rovi"
 *       '404':
 *         description: "Bunday foydalanuvchi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

users.get("/search", searchUser);

/**
 * @swagger
 * /users/search/{name}:
 *   get:
 *     summary: "Foydalanuvchilarni qidirish"
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Qidiruv natijalari"
 *       '404':
 *         description: "Bunday foydalanuvchi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

users.get("/search/:name", searchUser);

/**
 * @swagger
 * /users/updateById/{id}:
 *   put:
 *     summary: "Foydalanuvchini yangilash (kamida bitta maydon)"
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Foydalanuvchi ID si"
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 maxLength: 50
 *                 description: "Ismi"
 *               last_name:
 *                 type: string
 *                 maxLength: 50
 *                 description: "Familiyasi"
 *               email:
 *                 type: string
 *                 format: email
 *                 maxLength: 120
 *                 description: "Elektron pochta (yagona)"
 *               phone_number:
 *                 type: string
 *                 maxLength: 20
 *                 description: "Telefon raqami (+998XXXXXXXXX)"
 *               password:
 *                 type: string
 *                 maxLength: 30
 *                 description: "Parol (kamida 8 ta belgi, harf va raqam)"
 *               birth_date:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 example: "2011-08-19"
 *                 description: "Tug'ilgan sana (Date, YYYY-MM-DD)"
 *               is_active:
 *                 type: boolean
 *                 description: "Akkaunt faolmi"
 *     responses:
 *       '200':
 *         description: "Foydalanuvchi yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi"
 *       '404':
 *         description: "Foydalanuvchi topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

users.put("/updateById/:id", validate(updateUserValidationSchema), updateUser);

/**
 * @swagger
 * /users/deleteById/{id}:
 *   delete:
 *     summary: "Foydalanuvchini o'chirish"
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Foydalanuvchi ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Foydalanuvchi o'chirildi"
 *       '404':
 *         description: "Foydalanuvchi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

users.delete("/deleteById/:id", deleteUser);

module.exports = { users };
