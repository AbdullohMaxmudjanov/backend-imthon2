const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUI = require("swagger-ui-express");
const dns = require("dns");
const { normalizeBirthDate } = require("./utils/date");
require("dotenv").config();

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

// JSON parser that tolerates one common Swagger typo: an extra quote after a value.
// Example: {"user_id": "abc""} -> {"user_id": "abc"}
app.use((req, res, next) => {
  if (!req.is("application/json")) return next();

  let raw = "";
  req.setEncoding("utf8");
  req.on("data", (chunk) => {
    raw += chunk;
  });
  req.on("error", next);
  req.on("end", () => {
    if (!raw.trim()) {
      req.body = {};
      return next();
    }
    if (raw.length > 100 * 1024) {
      const error = new Error("request entity too large");
      error.status = 413;
      return next(error);
    }

    try {
      req.body = JSON.parse(raw);
      return next();
    } catch (parseError) {
      const repaired = raw.replace(/("(?:\\.|[^"\\])*")\s*"(?=\s*[,}])/g, "$1");
      if (repaired !== raw) {
        try {
          req.body = JSON.parse(repaired);
          console.warn(`JSON tuzatildi (qo'shimcha ") ${req.method} ${req.originalUrl}`);
          return next();
        } catch (repairedError) {
          // fall through to the normal 400 response below
        }
      }

      const error = new SyntaxError(parseError.message);
      error.status = 400;
      error.type = "entity.parse.failed";
      error.body = raw;
      return next(error);
    }
  });
});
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
let startupMigrationDone = false;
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

async function runStartupMigrations() {
  if (startupMigrationDone) return;
  try {
    const usersCollection = mongoose.connection.db.collection("users");
    const indexes = await usersCollection.indexes();
    const staleUsernameIndex = indexes.find((idx) => idx.name === "username_1");
    if (staleUsernameIndex) {
      await usersCollection.dropIndex("username_1");
      console.log("Dropped stale users.username_1 index");
    }

    let migrated = 0;
    const usersWithBirthDate = usersCollection.find({ birth_date: { $exists: true } });
    for await (const user of usersWithBirthDate) {
      const normalized = normalizeBirthDate(user.birth_date);
      if (!normalized || normalized === user.birth_date) continue;
      await usersCollection.updateOne(
        { _id: user._id },
        { $set: { birth_date: normalized } }
      );
      migrated += 1;
    }
    if (migrated) {
      console.log(`Converted ${migrated} birth_date value(s) to DD-MM-YYYY strings`);
    }
    startupMigrationDone = true;
  } catch (indexError) {
    console.error("Index/migration warning:", indexError.message);
  }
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
      family: 4,
    });
    connectionAttempt = 0;
    console.log("MongoDB is connected!");
    await runStartupMigrations();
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
