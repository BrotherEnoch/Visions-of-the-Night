import express from "express";
const router = express.Router();

router.post("/", (req, res) => {
  console.log("Dream received:", req.body);
  res.json({
    id: "dream-123",
    message: "Your dream has been recorded. The night is interpreting...",
    receivedAt: new Date().toISOString(),
  });
});

export default router;
