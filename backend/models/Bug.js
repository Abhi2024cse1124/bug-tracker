import mongoose from "mongoose";

const bugSchema = new mongoose.Schema({
title: { type: String, required: true },
description: { type: String },
severity: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
status: { type: String, enum: ["Open", "In Progress", "Closed"], default: "Open" },
reporter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model("Bug", bugSchema);
