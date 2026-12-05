import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const uri = process.env.MONGO_URI;
console.log("Attempting to connect using MONGO_URI...");

mongoose
  .connect(uri)
  .then(() => {
    console.log("MongoDB connection SUCCESS");
    process.exit(0);
  })
  .catch((err) => {
    console.error("MongoDB connection FAIL:");
    console.error(err.message);
    process.exit(1);
  });
