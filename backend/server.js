import dotenv from "dotenv";
dotenv.config();
console.log("ENV CHECK:", {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
});
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
