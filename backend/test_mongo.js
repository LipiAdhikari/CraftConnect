import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const uri = process.env.MONGO_URI;
console.log("Attempting to connect to:", uri);

mongoose
  .connect(uri)
  .then(() => {
    console.log("MongoDB connection SUCCESS");
    process.exit(0);
  })
  .catch((err) => {
    console.error("MongoDB connection FAIL:");
    console.error(err.message);
    if (err.message.includes("bad auth")) {
      console.error("Check your username and password.");
    } else if (err.message.includes("IP")) {
      console.error("IP address is not whitelisted in MongoDB Atlas.");
    }
    process.exit(1);
  });
