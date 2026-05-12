const Task = require("../models/Task");

exports.getTasks = async (req, res) => {
  const query = {};

  if (req.user.role === "sales") {
    query.assignedTo = req.user._id;
  }

  const tasks = await Task.find(query)
    .populate("assignedTo", "name email role")
    .populate("createdBy", "name email role")
    .sort({ createdAt: -1 });

  res.json(tasks);
};

exports.createTask = async (req, res) => {
  const task = await Task.create({
    ...req.body,
    createdBy: req.user._id
  });

  const populated = await task.populate("assignedTo", "name email role");
  res.status(201).json(populated);
};

exports.updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  Object.assign(task, req.body);
  await task.save();

  const populated = await task.populate("assignedTo", "name email role");
  res.json(populated);
};

exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted successfully" });
};
