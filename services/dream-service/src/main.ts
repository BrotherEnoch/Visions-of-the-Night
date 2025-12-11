import express from "express";
import dreamRoutes from "./src/dream.routes";

const app = express();
app.use(express.json());
app.use("/api/dreams", dreamRoutes);

app.get("/health", (_, res) => res.json({ status: "dream-service alive" }));

app.listen(4003, () => console.log("Dream Service running on 4003"));
