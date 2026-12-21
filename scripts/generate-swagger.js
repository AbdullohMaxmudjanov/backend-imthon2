const fs = require("fs");
const path = require("path");
const swaggerJsdoc = require("swagger-jsdoc");

const docs = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Internet-do'kon API",
      version: "1.0.0",
      description: "Internet-do'kon backend: 15 ta modul (Express + MongoDB + Swagger)",
    },
  },
  apis: [path.join(__dirname, "..", "routes", "*.js").replace(/\\/g, "/")],
});

const output = path.join(__dirname, "..", "swagger.json");
fs.writeFileSync(output, JSON.stringify(docs, null, 2) + "\n");
console.log("swagger.json generated:", output);
