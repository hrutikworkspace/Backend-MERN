require("dotenv").config();

const app = require("./src/app");
const connectMongoDB = require("./src/db/db");

const PORT = process.env.PORT || 8080;

const startServer = async () => {
  try {
    await connectMongoDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

startServer();
