const { Router } = require("express");
const categories = Router();

const {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  searchCategory,
} = require("../controllers/category.controller");

/**
 * @swagger
 * tags:
 *   - name: Categories
 *     description: "Kategoriyalar uchun API endpointlari"
 */

/**
 * @swagger
 * /categories/create:
 *   post:
 *     summary: "Yangi kategoriya qo'shish"
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, slug]
 *             example:
 *               parent_id: null
 *               name: Telefonlar
 *               slug: telefonlar
 *             properties:
 *               parent_id:
 *                 type: string
 *                 nullable: true
 *                 example: null
 *                 description: "Ota kategoriya ID si (category/_id; ixtiyoriy, null bo'lishi mumkin)"
 *               name:
 *                 type: string
 *                 maxLength: 80
 *                 description: "Kategoriya nomi"
 *               slug:
 *                 type: string
 *                 maxLength: 80
 *                 description: "Yagona slug"
 *     responses:
 *       '201':
 *         description: "Kategoriya qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

categories.post("/create", createCategory);

/**
 * @swagger
 * /categories/getAll:
 *   get:
 *     summary: "Barcha kategoriyalarni olish"
 *     tags: [Categories]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

categories.get("/getAll", getCategories);

/**
 * @swagger
 * /categories/getById/{id}:
 *   get:
 *     summary: "Kategoriyani ID bo'yicha olish"
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Kategoriya ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Kategoriya topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Kategoriya topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

categories.get("/getById/:id", getCategoryById);

/**
 * @swagger
 * /categories/search:
 *   get:
 *     summary: "Kategoriya qidirish (query parametr)"
 *     tags: [Categories]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Qidiruv so'zi (name, slug)"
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

categories.get("/search", searchCategory);

/**
 * @swagger
 * /categories/search/{name}:
 *   get:
 *     summary: "Kategoriya qidirish"
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Qidiruv so'zi (name, slug)"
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

categories.get("/search/:name", searchCategory);

/**
 * @swagger
 * /categories/updateById/{id}:
 *   put:
 *     summary: "Kategoriyani yangilash (kamida bitta maydon)"
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Kategoriya ID si"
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
 *               parent_id:
 *                 type: string
 *                 nullable: true
 *                 example: null
 *                 description: "Ota kategoriya ID si (category/_id; ixtiyoriy, null bo'lishi mumkin)"
 *               name:
 *                 type: string
 *                 maxLength: 80
 *                 description: "Kategoriya nomi"
 *               slug:
 *                 type: string
 *                 maxLength: 80
 *                 description: "Yagona slug"
 *     responses:
 *       '200':
 *         description: "Kategoriya yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '404':
 *         description: "Kategoriya topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

categories.put("/updateById/:id", updateCategory);

/**
 * @swagger
 * /categories/deleteById/{id}:
 *   delete:
 *     summary: "Kategoriyani o'chirish"
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Kategoriya ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Kategoriya o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Kategoriya topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

categories.delete("/deleteById/:id", deleteCategory);

module.exports = { categories };
