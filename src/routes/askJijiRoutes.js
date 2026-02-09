import express from "express";
import { askJijiController } from "../controllers/askJijiController.js";

const router = express.Router();

router.post("/ask-jiji", askJijiController);

export default router;