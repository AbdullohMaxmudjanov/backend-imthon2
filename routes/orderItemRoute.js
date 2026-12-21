const { Router } = require("express");
const orderItems = Router();

const {
  createOrderItem,
  getOrderItems,
  getOrderItemById,
  updateOrderItem,
  deleteOrderItem,
  getOrderItemsByOrder,
  getOrderItemsByProduct,
  searchOrderItem,
} = require("../controllers/orderItem.controller");

/**
 * @swagger
 * tags:
 *   - name: OrderItems
 *     description: "Buyurtma elementlari uchun API endpointlari"
 */

/**
 * @swagger
 * /order-items/create:
 *   post:
 *     summary: "Yangi buyurtma elementi qo'shish"
 *     tags: [OrderItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [order_id, product_id, quantity, unit_price]
 *             properties:
 *               order_id:
 *                 type: string
 *                 description: "Buyurtma ID si"
 *               product_id:
 *                 type: string
 *                 description: "Mahsulot ID si"
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 description: "Soni"
 *               unit_price:
 *                 type: number
 *                 minimum: 0
 *                 description: "Bitta mahsulot narxi"
 *     responses:
 *       '201':
 *         description: "Buyurtma elementi qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

orderItems.post("/create", createOrderItem);

/**
 * @swagger
 * /order-items/getAll:
 *   get:
 *     summary: "Barcha buyurtma elementlarini olish"
 *     tags: [OrderItems]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

orderItems.get("/getAll", getOrderItems);

/**
 * @swagger
 * /order-items/getById/{id}:
 *   get:
 *     summary: "Buyurtma elementini ID bo'yicha olish"
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Buyurtma elementi ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Buyurtma elementi topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Buyurtma elementi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

orderItems.get("/getById/:id", getOrderItemById);

/**
 * @swagger
 * /order-items/search:
 *   get:
 *     summary: "Buyurtma elementlarini qidirish (query parametr)"
 *     tags: [OrderItems]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Mahsulot nomi yoki order_id/product_id"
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

orderItems.get("/search", searchOrderItem);

/**
 * @swagger
 * /order-items/search/{name}:
 *   get:
 *     summary: "Buyurtma elementlarini qidirish"
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Mahsulot nomi yoki order_id/product_id"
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

orderItems.get("/search/:name", searchOrderItem);

/**
 * @swagger
 * /order-items/getByOrder/{orderId}:
 *   get:
 *     summary: "Buyurtma bo'yicha elementlarni olish"
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: orderId
 *         description: "orderId"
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

orderItems.get("/getByOrder/:orderId", getOrderItemsByOrder);

/**
 * @swagger
 * /order-items/getByProduct/{productId}:
 *   get:
 *     summary: "Mahsulot bo'yicha elementlarni olish"
 *     tags: [OrderItems]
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

orderItems.get("/getByProduct/:productId", getOrderItemsByProduct);

/**
 * @swagger
 * /order-items/updateById/{id}:
 *   put:
 *     summary: "Buyurtma elementini yangilash (kamida bitta maydon)"
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Buyurtma elementi ID si"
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
 *                 description: "Buyurtma ID si"
 *               product_id:
 *                 type: string
 *                 description: "Mahsulot ID si"
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 description: "Soni"
 *               unit_price:
 *                 type: number
 *                 minimum: 0
 *                 description: "Bitta mahsulot narxi"
 *     responses:
 *       '200':
 *         description: "Buyurtma elementi yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '404':
 *         description: "Buyurtma elementi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

orderItems.put("/updateById/:id", updateOrderItem);

/**
 * @swagger
 * /order-items/deleteById/{id}:
 *   delete:
 *     summary: "Buyurtma elementini o'chirish"
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Buyurtma elementi ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Buyurtma elementi o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Buyurtma elementi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

orderItems.delete("/deleteById/:id", deleteOrderItem);

module.exports = { orderItems };
