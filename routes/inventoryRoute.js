const { Router } = require("express");
const inventory = Router();

const {
  createInventory,
  getInventories,
  getInventoryById,
  updateInventory,
  deleteInventory,
  getInventoriesByProduct,
  getInventoriesByWarehouse,
  searchInventory,
} = require("../controllers/inventory.controller");

/**
 * @swagger
 * tags:
 *   - name: Inventory
 *     description: "Zaxiralar uchun API endpointlari"
 */

/**
 * @swagger
 * /inventory/create:
 *   post:
 *     summary: "Yangi zaxira qo'shish"
 *     tags: [Inventory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [product_id, warehouse_id]
 *             properties:
 *               product_id:
 *                 type: string
 *                 description: "Mahsulot ID si"
 *               warehouse_id:
 *                 type: string
 *                 description: "Ombor ID si"
 *               quantity:
 *                 type: integer
 *                 minimum: 0
 *                 description: "Ombordagi soni"
 *     responses:
 *       '201':
 *         description: "Zaxira qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

inventory.post("/create", createInventory);

/**
 * @swagger
 * /inventory/getAll:
 *   get:
 *     summary: "Barcha zaxiralarni olish"
 *     tags: [Inventory]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

inventory.get("/getAll", getInventories);

/**
 * @swagger
 * /inventory/getById/{id}:
 *   get:
 *     summary: "Zaxirani ID bo'yicha olish"
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Zaxira ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Zaxira topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Zaxira topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

inventory.get("/getById/:id", getInventoryById);

/**
 * @swagger
 * /inventory/search:
 *   get:
 *     summary: "Zaxiralarni qidirish (query parametr)"
 *     tags: [Inventory]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Mahsulot nomi, ombor nomi/shahri yoki ID"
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

inventory.get("/search", searchInventory);

/**
 * @swagger
 * /inventory/search/{name}:
 *   get:
 *     summary: "Zaxiralarni qidirish"
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Mahsulot nomi, ombor nomi/shahri yoki ID"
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

inventory.get("/search/:name", searchInventory);

/**
 * @swagger
 * /inventory/getByProduct/{productId}:
 *   get:
 *     summary: "Mahsulot zaxirasini omborlar bo'yicha olish"
 *     tags: [Inventory]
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

inventory.get("/getByProduct/:productId", getInventoriesByProduct);

/**
 * @swagger
 * /inventory/getByWarehouse/{warehouseId}:
 *   get:
 *     summary: "Ombordagi zaxiralarni olish"
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: warehouseId
 *         description: "warehouseId"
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

inventory.get("/getByWarehouse/:warehouseId", getInventoriesByWarehouse);

/**
 * @swagger
 * /inventory/updateById/{id}:
 *   put:
 *     summary: "Zaxirani yangilash (kamida bitta maydon)"
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Zaxira ID si"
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
 *               warehouse_id:
 *                 type: string
 *                 description: "Ombor ID si"
 *               quantity:
 *                 type: integer
 *                 minimum: 0
 *                 description: "Ombordagi soni"
 *     responses:
 *       '200':
 *         description: "Zaxira yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '404':
 *         description: "Zaxira topilmadi"
 *       '409':
 *         description: "Takrorlanuvchi qiymat"
 *       '500':
 *         description: "Ichki server xatosi"
 */

inventory.put("/updateById/:id", updateInventory);

/**
 * @swagger
 * /inventory/deleteById/{id}:
 *   delete:
 *     summary: "Zaxirani o'chirish"
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Zaxira ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Zaxira o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Zaxira topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

inventory.delete("/deleteById/:id", deleteInventory);

module.exports = { inventory };
