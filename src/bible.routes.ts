import { Router } from "express";
const router = Router();
router.get("/search", (req, res) => res.json({ verse: "John 3:16", text: "For God so loved the world..." }));
export default router;
