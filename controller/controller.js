
import Food from "../models/model.js";

// Add food
export const addFood = async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json({
      success: true,
      message: "Food added successfully",
      data: food
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all food
export const getFood = async (req, res) => {
  try {
    const foods = await Food.find().sort({ expiryDate: 1 });
    res.status(200).json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update food
export const updateFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!food) {
      return res.status(404).json({ message: "Food not found" });
    }

    res.json({ success: true, data: food });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete food
export const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({ message: "Food not found" });
    }

    res.json({
      success: true,
      message: "Food deleted successfully"
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Inventory summary
export const getSummary = async (req, res) => {
  try {
    const foods = await Food.find();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const soon = new Date(today);
    soon.setDate(soon.getDate() + 3);

    const summary = {
      total: foods.length,
      expired: foods.filter(f => new Date(f.expiryDate) < today).length,
      expiringSoon: foods.filter(f => {
        const date = new Date(f.expiryDate);
        return date >= today && date <= soon;
      }).length,
      fresh: foods.filter(f => new Date(f.expiryDate) > soon).length
    };

    res.json({ success: true, data: summary });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
  
