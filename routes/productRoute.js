const { Router } = require("express");
const products = Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProduct,
  getProductsByCategory,
  getProductsByBrand,
} = require("../controllers/product.controller");

/**
 * @swagger
 * tags:
 *   - name: Products
 *     description: "Mahsulotlar uchun API endpointlari"
 */

/**
 * @swagger
 * /products/create:
 *   post:
 *     summary: "Yangi mahsulot qo'shish"
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [category_id, name, price]
 *             properties:
 *               category_id:
 *                 type: string
 *                 description: "Kategoriya ID si"
 *               brand_id:
 *                 type: string
 *                 nullable: true
 *                 description: "Brend ID si"
 *               name:
 *                 type: string
 *                 maxLength: 150
 *                 description: "Mahsulot nomi"
 *               description:
 *                 type: string
 *                 maxLength: 5000
 *                 description: "Tavsif"
 *               price:
 *                 type: number
 *                 minimum: 0
 *                 description: "Narxi (UZS)"
 *               discount_percent:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 100
 *                 description: "Chegirma foizi"
 *               is_active:
 *                 type: boolean
 *                 description: "Sotuvdami"
 *     responses:
 *       '201':
 *         description: "Mahsulot qo'shildi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

products.post("/create", createProduct);

/**
 * @swagger
 * /products/getAll:
 *   get:
 *     summary: "Barcha mahsulotlarni olish"
 *     tags: [Products]
 *     responses:
 *       '200':
 *         description: "Ro'yxat qaytarildi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

products.get("/getAll", getProducts);

/**
 * @swagger
 * /products/getById/{id}:
 *   get:
 *     summary: "Mahsulotni ID bo'yicha olish"
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Mahsulot ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Mahsulot topildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Mahsulot topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

products.get("/getById/:id", getProductById);

/**
 * @swagger
 * /products/search:
 *   get:
 *     summary: "Mahsulot qidirish (query parametr)"
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: query
 *         description: "Qidiruv so'zi (name, description)"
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

products.get("/search", searchProduct);

/**
 * @swagger
 * /products/search/{name}:
 *   get:
 *     summary: "Mahsulot qidirish"
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: name
 *         description: "Qidiruv so'zi (name, description)"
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

products.get("/search/:name", searchProduct);

/**
 * @swagger
 * /products/getByCategory/{categoryId}:
 *   get:
 *     summary: "Kategoriya bo'yicha mahsulotlarni olish"
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         description: "categoryId"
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

products.get("/getByCategory/:categoryId", getProductsByCategory);

/**
 * @swagger
 * /products/getByBrand/{brandId}:
 *   get:
 *     summary: "Brend bo'yicha mahsulotlarni olish"
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: brandId
 *         description: "brandId"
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

products.get("/getByBrand/:brandId", getProductsByBrand);

/**
 * @swagger
 * /products/updateById/{id}:
 *   put:
 *     summary: "Mahsulotni yangilash (kamida bitta maydon)"
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Mahsulot ID si"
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
 *               category_id:
 *                 type: string
 *                 description: "Kategoriya ID si"
 *               brand_id:
 *                 type: string
 *                 nullable: true
 *                 description: "Brend ID si"
 *               name:
 *                 type: string
 *                 maxLength: 150
 *                 description: "Mahsulot nomi"
 *               description:
 *                 type: string
 *                 maxLength: 5000
 *                 description: "Tavsif"
 *               price:
 *                 type: number
 *                 minimum: 0
 *                 description: "Narxi (UZS)"
 *               discount_percent:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 100
 *                 description: "Chegirma foizi"
 *               is_active:
 *                 type: boolean
 *                 description: "Sotuvdami"
 *     responses:
 *       '200':
 *         description: "Mahsulot yangilandi"
 *       '400':
 *         description: "Validatsiya xatosi yoki bog'langan ma'lumot topilmadi"
 *       '404':
 *         description: "Mahsulot topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

products.put("/updateById/:id", updateProduct);

/**
 * @swagger
 * /products/deleteById/{id}:
 *   delete:
 *     summary: "Mahsulotni o'chirish"
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         description: "Mahsulot ID si"
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: "Mahsulot o'chirildi"
 *       '400':
 *         description: "Noto'g'ri ID formati"
 *       '404':
 *         description: "Mahsulot topilmadi"
 *       '500':
 *         description: "Ichki server xatosi"
 */

products.delete("/deleteById/:id", deleteProduct);

module.exports = { products };
