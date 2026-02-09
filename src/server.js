import express from "express";
import dotenv from "dotenv";
import askJijiRoutes from "./routes/askJijiRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/", askJijiRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});