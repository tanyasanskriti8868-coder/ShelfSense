
import express from "express";
import cors from "cors";

import foodRoutes from "./route/route.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to ShelfSense API",
    description: "Smart Food Inventory Management System",
    status: "Running"
  });
});

app.use("/api/foods", foodRoutes);

export default app;
  
