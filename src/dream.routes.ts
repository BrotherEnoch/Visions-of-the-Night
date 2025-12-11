import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "Dream routes alive — Visions of the Night is breathing." });
});

router.post("/", (req, res) => {
  res.status(201).json({ message: "Dream received. The night remembers.", data: req.body });
});

export default router;
