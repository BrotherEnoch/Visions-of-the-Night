import { Router } from "express";
const router = Router();
router.get("/", (req, res) => res.json({ message: "Your dream history" }));
export default router;
