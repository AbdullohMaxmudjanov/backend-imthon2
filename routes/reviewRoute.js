const { Router } = require("express");
const reviews = Router();

const {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
  getReviewsByProduct,
  getReviewsByUser,
  searchReview,
} = require("../controllers/review.controller");

/**
 * @swagger
 * tags:
 *   - name: Reviews
 *     description: "Sharhlar uchun API endpointlari"
 */

/**
 * @swagger
 * /reviews/create:
 *   post:
 *     summary: "Yangi sharh qo'shish"
 *     tags: [Reviews]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [user_id, product_id, rating]
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: "Foydalanuvchi ID si"
 *               product_id:
 *                 type: string
 *                 description: "Mahsulot ID si"
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 description: "Baho (1 dan 5 gacha)"
 *               comment:
 *                 type: string
 *                 maxLength: 2000
 *                 description: "Izoh"
 *     responses:
 *       '201':
 *         description: "Sharh qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

reviews.post("/create", createReview);

/**
 * @swagger
 * /reviews/getAll:
 *   get:
 *     summary: "Barcha sharhlarni olish"
 *     tags: [Reviews]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

reviews.get("/getAll", getReviews);

/**
 * @swagger
 * /reviews/getById/{id}:
 *   get:
 *     summary: "Sharhni ID bo'yicha olish"
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Sharh ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Sharh topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Sharh topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

reviews.get("/getById/:id", getReviewById);

/**
 * @swagger
 * /reviews/search:
 *   get:
 *     summary: "Sharhlarni qidirish (query parametr)"
 *     tags: [Reviews]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Izoh matni, foydalanuvchi, mahsulot nomi yoki ID"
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

reviews.get("/search", searchReview);

/**
 * @swagger
 * /reviews/search/{name}:
 *   get:
 *     summary: "Sharhlarni qidirish"
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Izoh matni, foydalanuvchi, mahsulot nomi yoki ID"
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

reviews.get("/search/:name", searchReview);

/**
 * @swagger
 * /reviews/getByProduct/{productId}:
 *   get:
 *     summary: "Mahsulot sharhlarini olish"
 *     tags: [Reviews]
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

reviews.get("/getByProduct/:productId", getReviewsByProduct);

/**
 * @swagger
 * /reviews/getByUser/{userId}:
 *   get:
 *     summary: "Foydalanuvchi sharhlarini olish"
 *     tags: [Reviews]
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

reviews.get("/getByUser/:userId", getReviewsByUser);

/**
 * @swagger
 * /reviews/updateById/{id}:
 *   put:
 *     summary: "Sharhni yangilash (kamida bitta maydon)"
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Sharh ID si"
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
 *               product_id:
 *                 type: string
 *                 description: "Mahsulot ID si"
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 description: "Baho (1 dan 5 gacha)"
 *               comment:
 *                 type: string
 *                 maxLength: 2000
 *                 description: "Izoh"
 *     responses:
 *       '200':
 *         description: "Sharh yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '404':
 *         description: "Sharh topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

reviews.put("/updateById/:id", updateReview);

/**
 * @swagger
 * /reviews/deleteById/{id}:
 *   delete:
 *     summary: "Sharhni o'chirish"
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Sharh ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Sharh o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Sharh topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

reviews.delete("/deleteById/:id", deleteReview);

module.exports = { reviews };
