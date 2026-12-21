const { Router } = require("express");
const payments = Router();

const {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
  searchPayment,
} = require("../controllers/payment.controller");

/**
 * @swagger
 * tags:
 *   - name: Payments
 *     description: "To'lovlar uchun API endpointlari"
 */

/**
 * @swagger
 * /payments/create:
 *   post:
 *     summary: "Yangi to'lov qo'shish"
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [order_id, amount, method]
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: "Buyurtma ID si (bitta buyurtmaga bitta to'lov)"
 *               amount:
 *                 type: number
 *                 minimum: 0
 *                 description: "To'lov summasi"
 *               method:
 *                 type: string
 *                 enum: [card, cash, click, payme, uzum]
 *                 maxLength: 20
 *                 description: "To'lov usuli"
 *               status:
 *                 type: string
 *                 enum: [pending, paid, failed, refunded]
 *                 maxLength: 20
 *                 description: "To'lov holati"
 *               transaction_code:
 *                 type: string
 *                 maxLength: 64
 *                 description: "Tranzaksiya kodi"
 *               paid_at:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 description: "To'langan vaqt"
 *     responses:
 *       '201':
 *         description: "To'lov qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

payments.post("/create", createPayment);

/**
 * @swagger
 * /payments/getAll:
 *   get:
 *     summary: "Barcha to'lovlarni olish"
 *     tags: [Payments]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

payments.get("/getAll", getPayments);

/**
 * @swagger
 * /payments/getById/{id}:
 *   get:
 *     summary: "To'lovni ID bo'yicha olish"
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "To'lov ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "To'lov topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "To'lov topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

payments.get("/getById/:id", getPaymentById);

/**
 * @swagger
 * /payments/search:
 *   get:
 *     summary: "To'lovlarni qidirish (query parametr)"
 *     tags: [Payments]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Method, status, transaction_code yoki order_id"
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

payments.get("/search", searchPayment);

/**
 * @swagger
 * /payments/search/{name}:
 *   get:
 *     summary: "To'lovlarni qidirish"
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Method, status, transaction_code yoki order_id"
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

payments.get("/search/:name", searchPayment);

/**
 * @swagger
 * /payments/updateById/{id}:
 *   put:
 *     summary: "To'lovni yangilash (kamida bitta maydon)"
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "To'lov ID si"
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
 *               order_id:
 *                 type: string
 *                 description: "Buyurtma ID si (bitta buyurtmaga bitta to'lov)"
 *               amount:
 *                 type: number
 *                 minimum: 0
 *                 description: "To'lov summasi"
 *               method:
 *                 type: string
 *                 enum: [card, cash, click, payme, uzum]
 *                 maxLength: 20
 *                 description: "To'lov usuli"
 *               status:
 *                 type: string
 *                 enum: [pending, paid, failed, refunded]
 *                 maxLength: 20
 *                 description: "To'lov holati"
 *               transaction_code:
 *                 type: string
 *                 maxLength: 64
 *                 description: "Tranzaksiya kodi"
 *               paid_at:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 description: "To'langan vaqt"
 *     responses:
 *       '200':
 *         description: "To'lov yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '404':
 *         description: "To'lov topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

payments.put("/updateById/:id", updatePayment);

/**
 * @swagger
 * /payments/deleteById/{id}:
 *   delete:
 *     summary: "To'lovni o'chirish"
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "To'lov ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "To'lov o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "To'lov topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

payments.delete("/deleteById/:id", deletePayment);

module.exports = { payments };
