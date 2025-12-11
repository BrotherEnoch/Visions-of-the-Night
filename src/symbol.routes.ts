import { Router } from "express";
const router = Router();
router.get("/", (req, res) => res.json({ message: "Symbol library ready" }));
export default router;
