import Task, { STAGES } from "../models/Task.js";

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ updatedAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to fetch tasks" });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, stage } = req.body;
    if (!title?.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }
    if (stage && !STAGES.includes(stage)) {
      return res.status(400).json({ message: "Invalid stage" });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() || "",
      stage: stage || "Todo",
      user: req.user._id,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to create task" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const { title, description, stage } = req.body;
    if (title !== undefined) {
      if (!title?.trim()) {
        return res.status(400).json({ message: "Title cannot be empty" });
      }
      task.title = title.trim();
    }
    if (description !== undefined) task.description = description.trim();
    if (stage !== undefined) {
      if (!STAGES.includes(stage)) {
        return res.status(400).json({ message: "Invalid stage" });
      }
      task.stage = stage;
    }

    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to update task" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to delete task" });
  }
};
