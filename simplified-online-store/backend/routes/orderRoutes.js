import express from "express";
const router = express.Router();

// Dummy order API
router.post("/", (req, res) => {
  res.json("Order placed successfully (dummy)");
});

export default router;