import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: String,
  items: Array,
  totalPrice: Number
});

export default mongoose.model("Order", orderSchema);