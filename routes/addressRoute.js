const { Router } = require("express");
const addresses = Router();

const {
  createAddress,
  getAddresses,
  getAddressById,
  updateAddress,
  deleteAddress,
  getAddressesByUser,
  searchAddress,
} = require("../controllers/address.controller");

/**
 * @swagger
 * tags:
 *   - name: Addresses
 *     description: "Manzillar uchun API endpointlari"
 */

/**
 * @swagger
 * /addresses/create:
 *   post:
 *     summary: "Yangi manzil qo'shish"
 *     tags: [Addresses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [user_id, city, street]
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: "Foydalanuvchi ID si"
 *               city:
 *                 type: string
 *                 maxLength: 60
 *                 description: "Shahar"
 *               district:
 *                 type: string
 *                 maxLength: 60
 *                 description: "Tuman"
 *               street:
 *                 type: string
 *                 maxLength: 120
 *                 description: "Ko'cha"
 *               house_number:
 *                 type: string
 *                 maxLength: 10
 *                 description: "Uy raqami"
 *               postal_code:
 *                 type: string
 *                 maxLength: 10
 *                 description: "Pochta indeksi"
 *               is_default:
 *                 type: boolean
 *                 description: "Asosiy manzilmi"
 *     responses:
 *       '201':
 *         description: "Manzil qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

addresses.post("/create", createAddress);

/**
 * @swagger
 * /addresses/getAll:
 *   get:
 *     summary: "Barcha manzillarni olish"
 *     tags: [Addresses]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

addresses.get("/getAll", getAddresses);

/**
 * @swagger
 * /addresses/getById/{id}:
 *   get:
 *     summary: "Manzilni ID bo'yicha olish"
 *     tags: [Addresses]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Manzil ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Manzil topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Manzil topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

addresses.get("/getById/:id", getAddressById);

/**
 * @swagger
 * /addresses/search:
 *   get:
 *     summary: "Manzil qidirish (query parametr)"
 *     tags: [Addresses]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Qidiruv so'zi (city, district, street, house_number, postal_code)"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Natijalar qaytarildi"
 *       '400':
 *         description: "Noto'g'ri qidiruv so'rovi"
 *       '404':
 *         description: "Hech narsa topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

addresses.get("/search", searchAddress);

/**
 * @swagger
 * /addresses/search/{name}:
 *   get:
 *     summary: "Manzil qidirish"
 *     tags: [Addresses]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Qidiruv so'zi (city, district, street, house_number, postal_code)"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Natijalar qaytarildi"
 *       '400':
 *         description: "Noto'g'ri qidiruv so'rovi"
 *       '404':
 *         description: "Hech narsa topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

addresses.get("/search/:name", searchAddress);

/**
 * @swagger
 * /addresses/getByUser/{userId}:
 *   get:
 *     summary: "Foydalanuvchining manzillarini olish"
 *     tags: [Addresses]
 *     parameters:
 *       - in: path
 *         name: userId
 *         description: "userId"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Muvaffaqiyatli bajarildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '500':
 *         description: "Ichki server xatosi"
 */

addresses.get("/getByUser/:userId", getAddressesByUser);

/**
 * @swagger
 * /addresses/updateById/{id}:
 *   put:
 *     summary: "Manzilni yangilash (kamida bitta maydon)"
 *     tags: [Addresses]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Manzil ID si"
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
 *               user_id:
 *                 type: string
 *                 description: "Foydalanuvchi ID si"
 *               city:
 *                 type: string
 *                 maxLength: 60
 *                 description: "Shahar"
 *               district:
 *                 type: string
 *                 maxLength: 60
 *                 description: "Tuman"
 *               street:
 *                 type: string
 *                 maxLength: 120
 *                 description: "Ko'cha"
 *               house_number:
 *                 type: string
 *                 maxLength: 10
 *                 description: "Uy raqami"
 *               postal_code:
 *                 type: string
 *                 maxLength: 10
 *                 description: "Pochta indeksi"
 *               is_default:
 *                 type: boolean
 *                 description: "Asosiy manzilmi"
 *     responses:
 *       '200':
 *         description: "Manzil yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '404':
 *         description: "Manzil topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

addresses.put("/updateById/:id", updateAddress);

/**
 * @swagger
 * /addresses/deleteById/{id}:
 *   delete:
 *     summary: "Manzilni o'chirish"
 *     tags: [Addresses]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Manzil ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Manzil o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Manzil topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

addresses.delete("/deleteById/:id", deleteAddress);

module.exports = { addresses };
