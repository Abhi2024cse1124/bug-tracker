import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

const run = async () => {
await connectDB(process.env.MONGO_URI);
const adminEmail = "admin@example.com";
const exists = await User.findOne({ email: adminEmail });
if (exists) {
console.log("Admin already exists");
process.exit(0);
}
const admin = new User({ name: "Admin", email: adminEmail, password: "admin123", role: "admin" });
await admin.save();
console.log("Admin created: admin@example.com / admin123");
process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });
