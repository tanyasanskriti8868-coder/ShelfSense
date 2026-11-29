
import express from "express";

import {
  addFood,
  getFood,
  updateFood,
  deleteFood,
  getSummary
} from "../controller/controller.js";

const router = express.Router();

router.post("/", addFood);
router.get("/", getFood);
router.get("/summary", getSummary);
router.put("/:id", updateFood);
router.delete("/:id", deleteFood);

export default router;
  
