const { Router } = require("express");
const coupons = Router();

const {
  createCoupon,
  getCoupons,
  getCouponById,
  updateCoupon,
  deleteCoupon,
  searchCoupon,
} = require("../controllers/coupon.controller");

/**
 * @swagger
 * tags:
 *   - name: Coupons
 *     description: "Kuponlar uchun API endpointlari"
 */

/**
 * @swagger
 * /coupons/create:
 *   post:
 *     summary: "Yangi kupon qo'shish"
 *     tags: [Coupons]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [code, discount_percent, valid_from, valid_to]
 *             properties:
 *               code:
 *                 type: string
 *                 maxLength: 30
 *                 description: "Kupon kodi (yagona)"
 *               discount_percent:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 100
 *                 description: "Chegirma foizi"
 *               valid_from:
 *                 type: string
 *                 format: date
 *                 description: "Boshlanish sanasi (YYYY-MM-DD)"
 *               valid_to:
 *                 type: string
 *                 format: date
 *                 description: "Tugash sanasi (YYYY-MM-DD)"
 *               usage_limit:
 *                 type: integer
 *                 minimum: 1
 *                 nullable: true
 *                 description: "Ishlatish limiti (cheksiz bo'lsa null)"
 *               is_active:
 *                 type: boolean
 *                 description: "Faolmi"
 *     responses:
 *       '201':
 *         description: "Kupon qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

coupons.post("/create", createCoupon);

/**
 * @swagger
 * /coupons/getAll:
 *   get:
 *     summary: "Barcha kuponlarni olish"
 *     tags: [Coupons]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

coupons.get("/getAll", getCoupons);

/**
 * @swagger
 * /coupons/getById/{id}:
 *   get:
 *     summary: "Kuponni ID bo'yicha olish"
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Kupon ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Kupon topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Kupon topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

coupons.get("/getById/:id", getCouponById);

/**
 * @swagger
 * /coupons/search:
 *   get:
 *     summary: "Kupon qidirish (query parametr)"
 *     tags: [Coupons]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Qidiruv so'zi (code)"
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

coupons.get("/search", searchCoupon);

/**
 * @swagger
 * /coupons/search/{name}:
 *   get:
 *     summary: "Kupon qidirish"
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Qidiruv so'zi (code)"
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

coupons.get("/search/:name", searchCoupon);

/**
 * @swagger
 * /coupons/updateById/{id}:
 *   put:
 *     summary: "Kuponni yangilash (kamida bitta maydon)"
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Kupon ID si"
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
 *               code:
 *                 type: string
 *                 maxLength: 30
 *                 description: "Kupon kodi (yagona)"
 *               discount_percent:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 100
 *                 description: "Chegirma foizi"
 *               valid_from:
 *                 type: string
 *                 format: date
 *                 description: "Boshlanish sanasi (YYYY-MM-DD)"
 *               valid_to:
 *                 type: string
 *                 format: date
 *                 description: "Tugash sanasi (YYYY-MM-DD)"
 *               usage_limit:
 *                 type: integer
 *                 minimum: 1
 *                 nullable: true
 *                 description: "Ishlatish limiti (cheksiz bo'lsa null)"
 *               is_active:
 *                 type: boolean
 *                 description: "Faolmi"
 *     responses:
 *       '200':
 *         description: "Kupon yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi"
 *       '404':
 *         description: "Kupon topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

coupons.put("/updateById/:id", updateCoupon);

/**
 * @swagger
 * /coupons/deleteById/{id}:
 *   delete:
 *     summary: "Kuponni o'chirish"
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Kupon ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Kupon o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Kupon topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

coupons.delete("/deleteById/:id", deleteCoupon);

module.exports = { coupons };
