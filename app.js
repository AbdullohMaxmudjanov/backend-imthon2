const express = require("express");
const cors = require("cors");
const swaggerUI = require("swagger-ui-express");
const dns = require("dns");
require("dotenv").config();

// Ba’zi Windows/DNS muhitlarida SRV so‘rovlari sekin yoki ishlamaydi.
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (error) {
  // Serverless muhitda DNS sozlamalarini o‘zgartirish taqiqlanishi mumkin.
}

const app = express();

const defaultOrigins = ["http://localhost:3000", "http://localhost:3001"];
if (process.env.URL) defaultOrigins.push(process.env.URL);
if (process.env.DEPLOY_PRIME_URL) defaultOrigins.push(process.env.DEPLOY_PRIME_URL);

const allowedOrigins = (process.env.CORS_ORIGINS || defaultOrigins.join(","))
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(express.json());
app.use(cors({ origin: allowedOrigins.includes("*") ? true : allowedOrigins }));

// Netlify function ichida route fayllari bundle qilinadi, shuning uchun
// swagger.json oldindan yaratilib, require() orqali bundle’ga kiritiladi.
let swaggerDocs;
try {
  swaggerDocs = require("./swagger.json");
} catch (error) {
  const swaggerJsdoc = require("swagger-jsdoc");
  swaggerDocs = swaggerJsdoc({
    definition: {
      openapi: "3.0.0",
      info: {
        title: "Internet-do'kon API",
        version: "1.0.0",
        description: "Internet-do'kon backend: 15 ta modul (Express + MongoDB + Swagger)",
      },
    },
    apis: [__dirname + "/routes/*.js"],
  });
}

const baseUrl =
  process.env.PUBLIC_API_URL ||
  process.env.URL ||
  `http://localhost:${process.env.PORT || 3000}`;
swaggerDocs.servers = [{ url: baseUrl }];

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocs));

const { users } = require("./routes/userRoute");
app.use("/users", users);

const { categories } = require("./routes/categoryRoute");
app.use("/categories", categories);

const { brands } = require("./routes/brandRoute");
app.use("/brands", brands);

const { products } = require("./routes/productRoute");
app.use("/products", products);

const { addresses } = require("./routes/addressRoute");
app.use("/addresses", addresses);

const { coupons } = require("./routes/couponRoute");
app.use("/coupons", coupons);

const { orders } = require("./routes/orderRoute");
app.use("/orders", orders);

const { orderItems } = require("./routes/orderItemRoute");
app.use("/order-items", orderItems);

const { cartItems } = require("./routes/cartItemRoute");
app.use("/cart-items", cartItems);

const { warehouses } = require("./routes/warehouseRoute");
app.use("/warehouses", warehouses);

const { inventory } = require("./routes/inventoryRoute");
app.use("/inventory", inventory);

const { tags } = require("./routes/tagRoute");
app.use("/tags", tags);

const { productTags } = require("./routes/productTagRoute");
app.use("/product-tags", productTags);

const { reviews } = require("./routes/reviewRoute");
app.use("/reviews", reviews);

const { payments } = require("./routes/paymentRoute");
app.use("/payments", payments);

module.exports = app;
