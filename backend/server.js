import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import bugRoutes from "./routes/bugRoutes.js";

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/bugs", bugRoutes);

app.get("/", (req, res) => res.send("Bug Tracker API"));

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI).then(() => {
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
