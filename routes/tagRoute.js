const { Router } = require("express");
const tags = Router();

const {
  createTag,
  getTags,
  getTagById,
  updateTag,
  deleteTag,
  searchTag,
} = require("../controllers/tag.controller");

/**
 * @swagger
 * tags:
 *   - name: Tags
 *     description: "Teglar uchun API endpointlari"
 */

/**
 * @swagger
 * /tags/create:
 *   post:
 *     summary: "Yangi teg qo'shish"
 *     tags: [Tags]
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
 *                 maxLength: 50
 *                 description: "Teg nomi (yagona)"
 *     responses:
 *       '201':
 *         description: "Teg qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

tags.post("/create", createTag);

/**
 * @swagger
 * /tags/getAll:
 *   get:
 *     summary: "Barcha teglarni olish"
 *     tags: [Tags]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

tags.get("/getAll", getTags);

/**
 * @swagger
 * /tags/getById/{id}:
 *   get:
 *     summary: "Tegni ID bo'yicha olish"
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Teg ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Teg topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Teg topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

tags.get("/getById/:id", getTagById);

/**
 * @swagger
 * /tags/search:
 *   get:
 *     summary: "Teg qidirish (query parametr)"
 *     tags: [Tags]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Qidiruv so'zi (name)"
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

tags.get("/search", searchTag);

/**
 * @swagger
 * /tags/search/{name}:
 *   get:
 *     summary: "Teg qidirish"
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Qidiruv so'zi (name)"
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

tags.get("/search/:name", searchTag);

/**
 * @swagger
 * /tags/updateById/{id}:
 *   put:
 *     summary: "Tegni yangilash (kamida bitta maydon)"
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Teg ID si"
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
 *                 maxLength: 50
 *                 description: "Teg nomi (yagona)"
 *     responses:
 *       '200':
 *         description: "Teg yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi"
 *       '404':
 *         description: "Teg topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

tags.put("/updateById/:id", updateTag);

/**
 * @swagger
 * /tags/deleteById/{id}:
 *   delete:
 *     summary: "Tegni o'chirish"
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Teg ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Teg o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Teg topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

tags.delete("/deleteById/:id", deleteTag);

module.exports = { tags };
