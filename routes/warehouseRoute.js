const { Router } = require("express");
const warehouses = Router();

const {
  createWarehouse,
  getWarehouses,
  getWarehouseById,
  updateWarehouse,
  deleteWarehouse,
  searchWarehouse,
} = require("../controllers/warehouse.controller");

/**
 * @swagger
 * tags:
 *   - name: Warehouses
 *     description: "Tavar uchun API endpointlari"
 */

/**
 * @swagger
 * /warehouses/create:
 *   post:
 *     summary: "Yangi tavar qo'shish"
 *     tags: [Warehouses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, city]
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 80
 *                 description: "tavar nomi"
 *               city:
 *                 type: string
 *                 maxLength: 60
 *                 description: "Shahar"
 *               address:
 *                 type: string
 *                 maxLength: 150
 *                 description: "Manzil"
 *               phone_number:
 *                 type: string
 *                 maxLength: 20
 *                 description: "Telefon (+998XXXXXXXXX)"
 *     responses:
 *       '201':
 *         description: "tavar  qo'shildi"
 *       '404':
 *         description: "Tavar topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

warehouses.post("/create", createWarehouse);

/**
 * @swagger
 * /warehouses/getAll:
 *   get:
 *     summary: "Barcha tavarlarni olish"
 *     tags: [Warehouses]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '404':
 *         description: "Ro'yxat topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

warehouses.get("/getAll", getWarehouses);

/**
 * @swagger
 * /warehouses/getById/{id}:
 *   get:
 *     summary: "tavar ID bo'yicha olish"
 *     tags: [Warehouses]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "tavar ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "tavar topildi"
 *       '404':
 *         description: "tavar topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

warehouses.get("/getById/:id", getWarehouseById);

/**
 * @swagger
 * /warehouses/search:
 *   get:
 *     summary: "Tavar qidirish (query parametr)"
 *     tags: [Warehouses]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Qidiruv so'zi (name, city)"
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

warehouses.get("/search", searchWarehouse);

/**
 * @swagger
 * /warehouses/search/{name}:
 *   get:
 *     summary: "Tavar qidirish"
 *     tags: [Warehouses]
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

warehouses.get("/search/:name", searchWarehouse);

/**
 * @swagger
 * /warehouses/updateById/{id}:
 *   put:
 *     summary: "tavar yangilash"
 *     tags: [Warehouses]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Tavar ID si"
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
 *                 maxLength: 80
 *                 description: "tavar nomi"
 *               city:
 *                 type: string
 *                 maxLength: 60
 *                 description: "Shahar"
 *               address:
 *                 type: string
 *                 maxLength: 150
 *                 description: "Manzil"
 *               phone_number:
 *                 type: string
 *                 maxLength: 20
 *                 description: "Telefon (+998XXXXXXXXX)"
 *     responses:
 *       '200':
 *         description: "tavar yangilandi"
 *       '404':
 *         description: "tavar topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

warehouses.put("/updateById/:id", updateWarehouse);

/**
 * @swagger
 * /warehouses/deleteById/{id}:
 *   delete:
 *     summary: "Tavar o'chirish"
 *     tags: [Warehouses]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Tavar ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "tavar o'chirildi"
 *       '404':
 *         description: "tavar topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

warehouses.delete("/deleteById/:id", deleteWarehouse);
module.exports = { warehouses };
