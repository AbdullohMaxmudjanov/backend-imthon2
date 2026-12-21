const { Router } = require("express");
const cartItems = Router();

const {
  createCartItem,
  getCartItems,
  getCartItemById,
  updateCartItem,
  deleteCartItem,
  getCartItemsByUser,
  deleteCartItemsByUser,
  searchCartItem,
} = require("../controllers/cartItem.controller");

/**
 * @swagger
 * tags:
 *   - name: CartItems
 *     description: "Savat elementlari uchun API endpointlari"
 */

/**
 * @swagger
 * /cart-items/create:
 *   post:
 *     summary: "Yangi savat elementi qo'shish"
 *     tags: [CartItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [user_id, product_id]
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: "Foydalanuvchi ID si"
 *               product_id:
 *                 type: string
 *                 description: "Mahsulot ID si"
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 description: "Soni"
 *     responses:
 *       '201':
 *         description: "Savat elementi qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

cartItems.post("/create", createCartItem);

/**
 * @swagger
 * /cart-items/getAll:
 *   get:
 *     summary: "Barcha savat elementlarini olish"
 *     tags: [CartItems]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

cartItems.get("/getAll", getCartItems);

/**
 * @swagger
 * /cart-items/getById/{id}:
 *   get:
 *     summary: "Savat elementini ID bo'yicha olish"
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Savat elementi ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Savat elementi topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Savat elementi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

cartItems.get("/getById/:id", getCartItemById);

/**
 * @swagger
 * /cart-items/search:
 *   get:
 *     summary: "Savat elementlarini qidirish (query parametr)"
 *     tags: [CartItems]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Foydalanuvchi ismi/email, mahsulot nomi yoki ID"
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

cartItems.get("/search", searchCartItem);

/**
 * @swagger
 * /cart-items/search/{name}:
 *   get:
 *     summary: "Savat elementlarini qidirish"
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Foydalanuvchi ismi/email, mahsulot nomi yoki ID"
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

cartItems.get("/search/:name", searchCartItem);

/**
 * @swagger
 * /cart-items/getByUser/{userId}:
 *   get:
 *     summary: "Foydalanuvchi savatini olish"
 *     tags: [CartItems]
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

cartItems.get("/getByUser/:userId", getCartItemsByUser);

/**
 * @swagger
 * /cart-items/clearByUser/{userId}:
 *   delete:
 *     summary: "Foydalanuvchi savatini tozalash"
 *     tags: [CartItems]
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

cartItems.delete("/clearByUser/:userId", deleteCartItemsByUser);

/**
 * @swagger
 * /cart-items/updateById/{id}:
 *   put:
 *     summary: "Savat elementini yangilash (kamida bitta maydon)"
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Savat elementi ID si"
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
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 description: "Soni"
 *     responses:
 *       '200':
 *         description: "Savat elementi yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '404':
 *         description: "Savat elementi topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

cartItems.put("/updateById/:id", updateCartItem);

/**
 * @swagger
 * /cart-items/deleteById/{id}:
 *   delete:
 *     summary: "Savat elementini o'chirish"
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Savat elementi ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Savat elementi o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Savat elementi topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

cartItems.delete("/deleteById/:id", deleteCartItem);

module.exports = { cartItems };
