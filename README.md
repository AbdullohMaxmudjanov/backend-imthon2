# Internet-do'kon backend (15 modul)

Express + MongoDB (Mongoose) + Joi + JWT + Swagger.

## Ishga tushirish

```bash
npm install
# .env faylida MONGO_URL va JWT_SECRET ni to'ldiring
npm run dev
```

Swagger: http://localhost:3000/api-docs

Swagger hujjatlarini yangilash uchun (route izohlari o'zgarganda):

```bash
npm run swagger
```

## Papka tuzilmasi

```
index.js                    (Express server va MongoDB ulanishi)
swagger.json                (oldindan yaratilgan API hujjati)
scripts/generate-swagger.js
model/        *Schema.js        (Mongoose sxemalari)
validation/   *Validation.js    (Joi validatsiya)
controllers/  *.controller.js   (biznes logika)
routes/       *Route.js         (Swagger izohlari va route'lar)
```

## Qidiruv (search)

Barcha 15 modul ikkala usulni qo'llab-quvvatlaydi:
- Query parametr: `GET /<modul>/search?query=...`
- Path parametr: `GET /<modul>/search/:name`

## Endpointlar

### Users (`/users`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/users/register` | Yangi foydalanuvchini ro'yxatdan o'tkazish |
| POST | `/users/login` | Tizimga kirish (JWT token olish) |
| GET | `/users/getAll` | Barcha foydalanuvchilarni olish |
| GET | `/users/getById/:id` | Foydalanuvchini ID bo'yicha olish |
| GET | `/users/search?query=...` | Foydalanuvchilarni qidirish (query) |
| GET | `/users/search/:name` | Foydalanuvchilarni qidirish (path) |
| PUT | `/users/updateById/:id` | Foydalanuvchini yangilash (kamida bitta maydon) |
| DELETE | `/users/deleteById/:id` | Foydalanuvchini o'chirish |

### Categories (`/categories`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/categories/create` | Yangi kategoriya qo'shish |
| GET | `/categories/getAll` | Barcha kategoriyalarni olish |
| GET | `/categories/getById/:id` | Kategoriyani ID bo'yicha olish |
| GET | `/categories/search?query=...` | Kategoriya qidirish (query) |
| GET | `/categories/search/:name` | Kategoriya qidirish (path) |
| PUT | `/categories/updateById/:id` | Kategoriyani yangilash (kamida bitta maydon) |
| DELETE | `/categories/deleteById/:id` | Kategoriyani o'chirish |

### Brands (`/brands`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/brands/create` | Yangi brend qo'shish |
| GET | `/brands/getAll` | Barcha brendlarni olish |
| GET | `/brands/getById/:id` | Brendni ID bo'yicha olish |
| GET | `/brands/search?query=...` | Brend qidirish (query) |
| GET | `/brands/search/:name` | Brend qidirish (path) |
| PUT | `/brands/updateById/:id` | Brendni yangilash (kamida bitta maydon) |
| DELETE | `/brands/deleteById/:id` | Brendni o'chirish |

### Products (`/products`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/products/create` | Yangi mahsulot qo'shish |
| GET | `/products/getAll` | Barcha mahsulotlarni olish |
| GET | `/products/getById/:id` | Mahsulotni ID bo'yicha olish |
| GET | `/products/search?query=...` | Mahsulot qidirish (query) |
| GET | `/products/search/:name` | Mahsulot qidirish (path) |
| GET | `/products/getByCategory/:categoryId` | Kategoriya bo'yicha mahsulotlarni olish |
| GET | `/products/getByBrand/:brandId` | Brend bo'yicha mahsulotlarni olish |
| PUT | `/products/updateById/:id` | Mahsulotni yangilash (kamida bitta maydon) |
| DELETE | `/products/deleteById/:id` | Mahsulotni o'chirish |

### Addresses (`/addresses`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/addresses/create` | Yangi manzil qo'shish |
| GET | `/addresses/getAll` | Barcha manzillarni olish |
| GET | `/addresses/getById/:id` | Manzilni ID bo'yicha olish |
| GET | `/addresses/search?query=...` | Manzil qidirish (query) |
| GET | `/addresses/search/:name` | Manzil qidirish (path) |
| GET | `/addresses/getByUser/:userId` | Foydalanuvchining manzillarini olish |
| PUT | `/addresses/updateById/:id` | Manzilni yangilash (kamida bitta maydon) |
| DELETE | `/addresses/deleteById/:id` | Manzilni o'chirish |

### Coupons (`/coupons`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/coupons/create` | Yangi kupon qo'shish |
| GET | `/coupons/getAll` | Barcha kuponlarni olish |
| GET | `/coupons/getById/:id` | Kuponni ID bo'yicha olish |
| GET | `/coupons/search?query=...` | Kupon qidirish (query) |
| GET | `/coupons/search/:name` | Kupon qidirish (path) |
| PUT | `/coupons/updateById/:id` | Kuponni yangilash (kamida bitta maydon) |
| DELETE | `/coupons/deleteById/:id` | Kuponni o'chirish |

### Orders (`/orders`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/orders/create` | Yangi buyurtma qo'shish |
| GET | `/orders/getAll` | Barcha buyurtmalarni olish |
| GET | `/orders/getById/:id` | Buyurtmani ID bo'yicha olish |
| GET | `/orders/search?query=...` | Buyurtmalarni qidirish (query) |
| GET | `/orders/search/:name` | Buyurtmalarni qidirish (path) |
| GET | `/orders/getByUser/:userId` | Foydalanuvchining buyurtmalarini olish |
| PUT | `/orders/updateById/:id` | Buyurtmani yangilash (kamida bitta maydon) |
| DELETE | `/orders/deleteById/:id` | Buyurtmani o'chirish |

### OrderItems (`/order-items`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/order-items/create` | Yangi buyurtma elementi qo'shish |
| GET | `/order-items/getAll` | Barcha buyurtma elementlarini olish |
| GET | `/order-items/getById/:id` | Buyurtma elementini ID bo'yicha olish |
| GET | `/order-items/search?query=...` | Buyurtma elementlarini qidirish (query) |
| GET | `/order-items/search/:name` | Buyurtma elementlarini qidirish (path) |
| GET | `/order-items/getByOrder/:orderId` | Buyurtma bo'yicha elementlarni olish |
| GET | `/order-items/getByProduct/:productId` | Mahsulot bo'yicha elementlarni olish |
| PUT | `/order-items/updateById/:id` | Buyurtma elementini yangilash (kamida bitta maydon) |
| DELETE | `/order-items/deleteById/:id` | Buyurtma elementini o'chirish |

### CartItems (`/cart-items`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/cart-items/create` | Yangi savat elementi qo'shish |
| GET | `/cart-items/getAll` | Barcha savat elementlarini olish |
| GET | `/cart-items/getById/:id` | Savat elementini ID bo'yicha olish |
| GET | `/cart-items/search?query=...` | Savat elementlarini qidirish (query) |
| GET | `/cart-items/search/:name` | Savat elementlarini qidirish (path) |
| GET | `/cart-items/getByUser/:userId` | Foydalanuvchi savatini olish |
| DELETE | `/cart-items/clearByUser/:userId` | Foydalanuvchi savatini tozalash |
| PUT | `/cart-items/updateById/:id` | Savat elementini yangilash (kamida bitta maydon) |
| DELETE | `/cart-items/deleteById/:id` | Savat elementini o'chirish |

### Warehouses (`/warehouses`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/warehouses/create` | Yangi ombor qo'shish |
| GET | `/warehouses/getAll` | Barcha omborlarni olish |
| GET | `/warehouses/getById/:id` | Omborni ID bo'yicha olish |
| GET | `/warehouses/search?query=...` | Ombor qidirish (query) |
| GET | `/warehouses/search/:name` | Ombor qidirish (path) |
| PUT | `/warehouses/updateById/:id` | Omborni yangilash (kamida bitta maydon) |
| DELETE | `/warehouses/deleteById/:id` | Omborni o'chirish |

### Inventory (`/inventory`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/inventory/create` | Yangi zaxira qo'shish |
| GET | `/inventory/getAll` | Barcha zaxiralarni olish |
| GET | `/inventory/getById/:id` | Zaxirani ID bo'yicha olish |
| GET | `/inventory/search?query=...` | Zaxiralarni qidirish (query) |
| GET | `/inventory/search/:name` | Zaxiralarni qidirish (path) |
| GET | `/inventory/getByProduct/:productId` | Mahsulot zaxirasini omborlar bo'yicha olish |
| GET | `/inventory/getByWarehouse/:warehouseId` | Ombordagi zaxiralarni olish |
| PUT | `/inventory/updateById/:id` | Zaxirani yangilash (kamida bitta maydon) |
| DELETE | `/inventory/deleteById/:id` | Zaxirani o'chirish |

### Tags (`/tags`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/tags/create` | Yangi teg qo'shish |
| GET | `/tags/getAll` | Barcha teglarni olish |
| GET | `/tags/getById/:id` | Tegni ID bo'yicha olish |
| GET | `/tags/search?query=...` | Teg qidirish (query) |
| GET | `/tags/search/:name` | Teg qidirish (path) |
| PUT | `/tags/updateById/:id` | Tegni yangilash (kamida bitta maydon) |
| DELETE | `/tags/deleteById/:id` | Tegni o'chirish |

### ProductTags (`/product-tags`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/product-tags/create` | Yangi mahsulot tegi qo'shish |
| GET | `/product-tags/getAll` | Barcha mahsulot teglarini olish |
| GET | `/product-tags/getById/:id` | Mahsulot tegini ID bo'yicha olish |
| GET | `/product-tags/search?query=...` | Mahsulot teglarini qidirish (query) |
| GET | `/product-tags/search/:name` | Mahsulot teglarini qidirish (path) |
| GET | `/product-tags/getByProduct/:productId` | Mahsulot teglarini olish |
| GET | `/product-tags/getByTag/:tagId` | Teg bo'yicha mahsulotlarni olish |
| PUT | `/product-tags/updateById/:id` | Mahsulot tegini yangilash (kamida bitta maydon) |
| DELETE | `/product-tags/deleteById/:id` | Mahsulot tegini o'chirish |

### Reviews (`/reviews`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/reviews/create` | Yangi sharh qo'shish |
| GET | `/reviews/getAll` | Barcha sharhlarni olish |
| GET | `/reviews/getById/:id` | Sharhni ID bo'yicha olish |
| GET | `/reviews/search?query=...` | Sharhlarni qidirish (query) |
| GET | `/reviews/search/:name` | Sharhlarni qidirish (path) |
| GET | `/reviews/getByProduct/:productId` | Mahsulot sharhlarini olish |
| GET | `/reviews/getByUser/:userId` | Foydalanuvchi sharhlarini olish |
| PUT | `/reviews/updateById/:id` | Sharhni yangilash (kamida bitta maydon) |
| DELETE | `/reviews/deleteById/:id` | Sharhni o'chirish |

### Payments (`/payments`)

| Metod | Yo'l | Tavsif |
|---|---|---|
| POST | `/payments/create` | Yangi to'lov qo'shish |
| GET | `/payments/getAll` | Barcha to'lovlarni olish |
| GET | `/payments/getById/:id` | To'lovni ID bo'yicha olish |
| GET | `/payments/search?query=...` | To'lovlarni qidirish (query) |
| GET | `/payments/search/:name` | To'lovlarni qidirish (path) |
| PUT | `/payments/updateById/:id` | To'lovni yangilash (kamida bitta maydon) |
| DELETE | `/payments/deleteById/:id` | To'lovni o'chirish |
