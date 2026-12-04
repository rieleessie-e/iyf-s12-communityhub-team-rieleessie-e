
require("dotenv").config();

const connectDB = require("./src/config/db");
const app = require("./src/app");

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

const startServer = async () => {
  try {
    // Connect to MongoDB before starting the server
    await connectDB();

    // Start the Express server
    app.listen(PORT, () => {
      console.log(
        `KaziConnect API running on http://localhost:${PORT}`
      );
      console.log(`Running in ${NODE_ENV} mode`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
