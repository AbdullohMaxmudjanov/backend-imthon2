const app = require("./app");
const { connectToDB } = require("./db");

const PORT = process.env.PORT || 3000;

connectToDB()
  .then(() => console.log("MongoDB is connected!"))
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    console.error(
      "Check: 1) internet, 2) MongoDB Atlas IP whitelist, 3) MONGO_URL in .env"
    );
  });

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log(`Swagger docs at http://localhost:${PORT}/api-docs`);
});
