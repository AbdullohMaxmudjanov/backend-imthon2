const { Router } = require("express");
const brands = Router();

const {
  createBrand,
  getBrands,
  getBrandById,
  updateBrand,
  deleteBrand,
  searchBrand,
} = require("../controllers/brand.controller");

/**
 * @swagger
 * tags:
 *   - name: Brands
 *     description: "Brendlar uchun API endpointlari"
 */

/**
 * @swagger
 * /brands/create:
 *   post:
 *     summary: "Yangi brend qo'shish"
 *     tags: [Brands]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 80
 *                 description: "Brend nomi (yagona)"
 *               country:
 *                 type: string
 *                 maxLength: 60
 *                 description: "Davlat"
 *               website:
 *                 type: string
 *                 maxLength: 120
 *                 description: "Veb-sayt"
 *     responses:
 *       '201':
 *         description: "Brend qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

brands.post("/create", createBrand);

/**
 * @swagger
 * /brands/getAll:
 *   get:
 *     summary: "Barcha brendlarni olish"
 *     tags: [Brands]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

brands.get("/getAll", getBrands);

/**
 * @swagger
 * /brands/getById/{id}:
 *   get:
 *     summary: "Brendni ID bo'yicha olish"
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Brend ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Brend topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Brend topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

brands.get("/getById/:id", getBrandById);

/**
 * @swagger
 * /brands/search:
 *   get:
 *     summary: "Brend qidirish (query parametr)"
 *     tags: [Brands]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Qidiruv so'zi (name, country)"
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

brands.get("/search", searchBrand);

/**
 * @swagger
 * /brands/search/{name}:
 *   get:
 *     summary: "Brend qidirish"
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Qidiruv so'zi (name, country)"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Natijalar qaytarildi"
 *       '404':
 *         description: "Hech narsa topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

brands.get("/search/:name", searchBrand);

/**
 * @swagger
 * /brands/updateById/{id}:
 *   put:
 *     summary: "Brendni yangilash (kamida bitta maydon)"
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Brend ID si"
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
 *               name:
 *                 type: string
 *                 maxLength: 80
 *                 description: "Brend nomi (yagona)"
 *               country:
 *                 type: string
 *                 maxLength: 60
 *                 description: "Davlat"
 *               website:
 *                 type: string
 *                 maxLength: 120
 *                 description: "Veb-sayt"
 *     responses:
 *       '200':
 *         description: "Brend yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi"
 *       '404':
 *         description: "Brend topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

brands.put("/updateById/:id", updateBrand);

/**
 * @swagger
 * /brands/deleteById/{id}:
 *   delete:
 *     summary: "Brendni o'chirish"
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Brend ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Brend o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Brend topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

brands.delete("/deleteById/:id", deleteBrand);

module.exports = { brands };
