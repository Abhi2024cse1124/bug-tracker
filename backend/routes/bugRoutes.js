import express from "express";
import { createBug, getBugs, updateBugStatus } from "../controllers/bugController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticate);

router.post("/", createBug);            // create
router.get("/", getBugs);              // list with filters
router.patch("/:id/status", updateBugStatus); // update status

export default router;
