import User from "../models/User.js";
import jwt from "jsonwebtoken";

const generateToken = (user) => {
return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const register = async (req, res) => {
try {
const { name, email, password } = req.body;
if (await User.findOne({ email })) return res.status(400).json({ message: "Email exists" });
const user = new User({ name, email, password });
await user.save();
const token = generateToken(user);
res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
} catch (err) {
res.status(500).json({ message: err.message });
}
};

export const login = async (req, res) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user || !(await user.comparePassword(password))) {
    return res.status(400).json({ message: "Invalid credentials" });
}
const token = generateToken(user);
res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
} catch (err) {
res.status(500).json({ message: err.message });
}
};
