const { Router } = require("express");
const productTags = Router();

const {
  createProductTag,
  getProductTags,
  getProductTagById,
  updateProductTag,
  deleteProductTag,
  getProductTagsByProduct,
  getProductTagsByTag,
  searchProductTag,
} = require("../controllers/productTag.controller");

/**
 * @swagger
 * tags:
 *   - name: ProductTags
 *     description: "Mahsulot teglari uchun API endpointlari"
 */

/**
 * @swagger
 * /product-tags/create:
 *   post:
 *     summary: "Yangi mahsulot tegi qo'shish"
 *     tags: [ProductTags]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [product_id, tag_id]
 *             properties:
 *               product_id:
 *                 type: string
 *                 description: "Mahsulot ID si"
 *               tag_id:
 *                 type: string
 *                 description: "Teg ID si"
 *     responses:
 *       '201':
 *         description: "Mahsulot tegi qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

productTags.post("/create", createProductTag);

/**
 * @swagger
 * /product-tags/getAll:
 *   get:
 *     summary: "Barcha mahsulot teglarini olish"
 *     tags: [ProductTags]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

productTags.get("/getAll", getProductTags);

/**
 * @swagger
 * /product-tags/getById/{id}:
 *   get:
 *     summary: "Mahsulot tegini ID bo'yicha olish"
 *     tags: [ProductTags]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Mahsulot tegi ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Mahsulot tegi topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Mahsulot tegi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

productTags.get("/getById/:id", getProductTagById);

/**
 * @swagger
 * /product-tags/search:
 *   get:
 *     summary: "Mahsulot teglarini qidirish (query parametr)"
 *     tags: [ProductTags]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Mahsulot nomi, teg nomi yoki ID"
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

productTags.get("/search", searchProductTag);

/**
 * @swagger
 * /product-tags/search/{name}:
 *   get:
 *     summary: "Mahsulot teglarini qidirish"
 *     tags: [ProductTags]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Mahsulot nomi, teg nomi yoki ID"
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

productTags.get("/search/:name", searchProductTag);

/**
 * @swagger
 * /product-tags/getByProduct/{productId}:
 *   get:
 *     summary: "Mahsulot teglarini olish"
 *     tags: [ProductTags]
 *     parameters:
 *       - in: path
 *         name: productId
 *         description: "productId"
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

productTags.get("/getByProduct/:productId", getProductTagsByProduct);

/**
 * @swagger
 * /product-tags/getByTag/{tagId}:
 *   get:
 *     summary: "Teg bo'yicha mahsulotlarni olish"
 *     tags: [ProductTags]
 *     parameters:
 *       - in: path
 *         name: tagId
 *         description: "tagId"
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

productTags.get("/getByTag/:tagId", getProductTagsByTag);

/**
 * @swagger
 * /product-tags/updateById/{id}:
 *   put:
 *     summary: "Mahsulot tegini yangilash (kamida bitta maydon)"
 *     tags: [ProductTags]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Mahsulot tegi ID si"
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
 *               product_id:
 *                 type: string
 *                 description: "Mahsulot ID si"
 *               tag_id:
 *                 type: string
 *                 description: "Teg ID si"
 *     responses:
 *       '200':
 *         description: "Mahsulot tegi yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '404':
 *         description: "Mahsulot tegi topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

productTags.put("/updateById/:id", updateProductTag);

/**
 * @swagger
 * /product-tags/deleteById/{id}:
 *   delete:
 *     summary: "Mahsulot tegini o'chirish"
 *     tags: [ProductTags]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Mahsulot tegi ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Mahsulot tegi o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Mahsulot tegi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

productTags.delete("/deleteById/:id", deleteProductTag);

module.exports = { productTags };
