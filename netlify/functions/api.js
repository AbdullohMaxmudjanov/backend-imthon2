const serverless = require("serverless-http");
const app = require("../../app");
const { connectToDB } = require("../../db");

const handler = serverless(app);

exports.handler = async (event, context) => {
  // Ulanish ochiq qolsa Lambda tugamay qolmasligi uchun.
  if (context) context.callbackWaitsForEmptyEventLoop = false;

  const requestPath = event && event.path ? event.path : "/";
  const needsDb = !requestPath.startsWith("/api-docs");

  if (needsDb) {
    try {
      await connectToDB();
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
      return {
        statusCode: 503,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ error: "Database temporarily unavailable" }),
      };
    }
  }

  return handler(event, context);
};
