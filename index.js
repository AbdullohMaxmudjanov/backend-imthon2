const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUI = require("swagger-ui-express");
const dns = require("dns");
require("dotenv").config();

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(express.json({ limit: "100kb" }));
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
  })
);

const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Internet-do'kon API",
      version: "1.0.0",
      description: "Internet-do'kon backend: 15 ta modul (Express + MongoDB + Swagger)",
    },
    servers: [
      {
        url: "http://localhost:" + (process.env.PORT || 3000),
      },
    ],
  },
  apis: [__dirname + "/routes/*.js"],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocs));

app.use((req, res, next) => {
  if (req.path.startsWith("/api-docs")) return next();
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: "Ma'lumotlar bazasi bilan aloqa yo'q. Qayta ulanish kutilmoqda, keyinroq urinib ko'ring.",
    });
  }
  next();
});

mongoose.set("bufferCommands", false);

let reconnectTimer = null;
let isConnecting = false;
let isShuttingDown = false;
let connectionAttempt = 0;

function scheduleReconnect(delayMs = 5000) {
  if (isShuttingDown || reconnectTimer || isConnecting || mongoose.connection.readyState === 1) {
    return;
  }
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    connectToDB();
  }, delayMs);
}

async function connectToDB() {
  if (isShuttingDown || isConnecting || mongoose.connection.readyState === 1) {
    return;
  }

  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    console.error("MongoDB connection failed: MONGO_URL is not set in .env");
    return;
  }

  isConnecting = true;
  connectionAttempt += 1;
  try {
    await mongoose.connect(mongoUrl, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      maxIdleTimeMS: 30000,
      family: 4,
    });
    connectionAttempt = 0;
    console.log("MongoDB is connected!");
  } catch (error) {
    console.error(`MongoDB connection failed (attempt ${connectionAttempt}):`, error.message);
    console.error(
      "Check: 1) internet, 2) MongoDB Atlas IP whitelist, 3) MONGO_URL in .env"
    );
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect().catch(() => {});
    }
  } finally {
    isConnecting = false;
    if (mongoose.connection.readyState !== 1) {
      scheduleReconnect(5000);
    }
  }
}

mongoose.connection.on("disconnected", () => {
  console.error("MongoDB disconnected");
  scheduleReconnect(5000);
});
mongoose.connection.on("error", (err) => {
  console.error("MongoDB error:", err.message);
});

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

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      success: false,
      message: "Noto'g'ri JSON formati. Qo'shimcha \" belgisi, vergul yoki yopilmagan qavs bor-yo'qligini tekshiring.",
    });
  }
  console.error("Unhandled error:", error);
  return res.status(500).json({
    success: false,
    message: "Serverda ichki xatolik yuz berdi",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log(`Swagger docs at http://localhost:${PORT}/api-docs`);
});

connectToDB();

process.on("SIGINT", () => {
  isShuttingDown = true;
  if (reconnectTimer) clearTimeout(reconnectTimer);
  mongoose.disconnect().finally(() => process.exit(0));
});
