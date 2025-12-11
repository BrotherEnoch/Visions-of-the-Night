import { Router } from "express";
const router = Router();
router.get("/", (req, res) => res.json({ message: "Export ready" }));
export default router;
