import Bug from "../models/Bug.js";

export const createBug = async (req, res) => {
try {
const { title, description, severity } = req.body;
const bug = new Bug({ title, description, severity, reporter: req.user._id });
await bug.save();
res.status(201).json(bug);
} catch (err) {
res.status(500).json({ message: err.message });
}
};

export const getBugs = async (req, res) => {
try {
const { status, severity, q } = req.query;
const filter = {};
if (req.user.role !== "admin") filter.reporter = req.user._id;
if (status) filter.status = status;
if (severity) filter.severity = severity;
if (q) filter.title = { $regex: q, $options: "i" };
const bugs = await Bug.find(filter).populate("reporter", "name email");
res.json(bugs);
} catch (err) {
res.status(500).json({ message: err.message });
}
};

export const updateBugStatus = async (req, res) => {
try {
const { id } = req.params;
const { status } = req.body;
const bug = await Bug.findById(id);
if (!bug) return res.status(404).json({ message: "Bug not found" });

// reporters can only update their own bugs
if (req.user.role !== "admin" && bug.reporter.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Forbidden" });
}

bug.status = status;
await bug.save();
res.json(bug);
} catch (err) {
res.status(500).json({ message: err.message });
}
};
