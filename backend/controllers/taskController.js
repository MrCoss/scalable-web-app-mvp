import Task from "../models/Task.js";

export const getTasks = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      console.warn("❌ getTasks called without valid user");
      return res.status(401).json({ message: "Unauthorized access" });
    }

    const tasks = await Task.find({ createdBy: req.user._id }).sort({ createdAt: -1 });

    return res.status(200).json(tasks);
  } catch (err) {
    console.error("🔥 Error fetching tasks:", err.message);
    return res.status(500).json({ message: "Server error while loading tasks" });
  }
};

export const createTask = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      console.warn("❌ createTask called without valid user");
      return res.status(401).json({ message: "Unauthorized access" });
    }

    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const task = await Task.create({
      title,
      description,
      status: status || "In Progress",
      createdBy: req.user._id,
    });

    return res.status(201).json(task);
  } catch (err) {
    console.error("🔥 Error creating task:", err.message);
    return res.status(500).json({ message: "Server error while creating task" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      console.warn("❌ deleteTask called without valid user");
      return res.status(401).json({ message: "Unauthorized access" });
    }

    await Task.findOneAndDelete({ _id: req.params.id, createdBy: req.user._id });

    return res.status(200).json({ message: "Task deleted" });
  } catch (err) {
    console.error("🔥 Error deleting task:", err.message);
    return res.status(500).json({ message: "Server error while deleting task" });
  }
};
