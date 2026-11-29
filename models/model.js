
import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  unit: {
    type: String,
    default: "pieces"
  },
  expiryDate: {
    type: Date,
    required: true
  }
}, { timestamps: true });

const Food = mongoose.model("Food", foodSchema);

export default Food;
  
