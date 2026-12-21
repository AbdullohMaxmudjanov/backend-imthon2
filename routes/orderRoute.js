const { Router } = require("express");
const orders = Router();

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  getOrdersByUser,
  searchOrder,
} = require("../controllers/order.controller");

/**
 * @swagger
 * tags:
 *   - name: Orders
 *     description: "Buyurtmalar uchun API endpointlari"
 */

/**
 * @swagger
 * /orders/create:
 *   post:
 *     summary: "Yangi buyurtma qo'shish"
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [user_id, address_id, total_amount]
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: "Foydalanuvchi ID si"
 *               address_id:
 *                 type: string
 *                 description: "Yetkazib berish manzili ID si"
 *               coupon_id:
 *                 type: string
 *                 nullable: true
 *                 description: "Kupon ID si"
 *               status:
 *                 type: string
 *                 enum: [new, paid, shipped, delivered, cancelled]
 *                 maxLength: 20
 *                 description: "Buyurtma holati"
 *               total_amount:
 *                 type: number
 *                 minimum: 0
 *                 description: "Umumiy summa"
 *               delivered_at:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 description: "Yetkazilgan vaqt"
 *     responses:
 *       '201':
 *         description: "Buyurtma qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

orders.post("/create", createOrder);

/**
 * @swagger
 * /orders/getAll:
 *   get:
 *     summary: "Barcha buyurtmalarni olish"
 *     tags: [Orders]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

orders.get("/getAll", getOrders);

/**
 * @swagger
 * /orders/getById/{id}:
 *   get:
 *     summary: "Buyurtmani ID bo'yicha olish"
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Buyurtma ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Buyurtma topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Buyurtma topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

orders.get("/getById/:id", getOrderById);

/**
 * @swagger
 * /orders/search:
 *   get:
 *     summary: "Buyurtmalarni qidirish (query parametr)"
 *     tags: [Orders]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Status, foydalanuvchi, manzil, kupon kodi yoki ID"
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

orders.get("/search", searchOrder);

/**
 * @swagger
 * /orders/search/{name}:
 *   get:
 *     summary: "Buyurtmalarni qidirish"
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Status, foydalanuvchi, manzil, kupon kodi yoki ID"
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

orders.get("/search/:name", searchOrder);

/**
 * @swagger
 * /orders/getByUser/{userId}:
 *   get:
 *     summary: "Foydalanuvchining buyurtmalarini olish"
 *     tags: [Orders]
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

orders.get("/getByUser/:userId", getOrdersByUser);

/**
 * @swagger
 * /orders/updateById/{id}:
 *   put:
 *     summary: "Buyurtmani yangilash (kamida bitta maydon)"
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Buyurtma ID si"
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
 *               address_id:
 *                 type: string
 *                 description: "Yetkazib berish manzili ID si"
 *               coupon_id:
 *                 type: string
 *                 nullable: true
 *                 description: "Kupon ID si"
 *               status:
 *                 type: string
 *                 enum: [new, paid, shipped, delivered, cancelled]
 *                 maxLength: 20
 *                 description: "Buyurtma holati"
 *               total_amount:
 *                 type: number
 *                 minimum: 0
 *                 description: "Umumiy summa"
 *               delivered_at:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 description: "Yetkazilgan vaqt"
 *     responses:
 *       '200':
 *         description: "Buyurtma yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '404':
 *         description: "Buyurtma topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

orders.put("/updateById/:id", updateOrder);

/**
 * @swagger
 * /orders/deleteById/{id}:
 *   delete:
 *     summary: "Buyurtmani o'chirish"
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Buyurtma ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Buyurtma o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Buyurtma topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

orders.delete("/deleteById/:id", deleteOrder);

module.exports = { orders };
