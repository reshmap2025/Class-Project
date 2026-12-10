const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  try {
    const { userId, nurseName, floor, taskDescription, timeSlot, status } = req.body;

    if (!userId || !nurseName || !floor || !taskDescription || !timeSlot) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const taskId = "T-" + Math.floor(1000 + Math.random() * 9000);

    const newTask = await Task.create({
      taskId,
      userId: userId.trim(),
      nurseName,
      floor,
      taskDescription,
      timeSlot,
      status: status || "Pending",
    });

    res.status(201).json({ success: true, message: "Task assigned successfully", task: newTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getTasksByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const tasks = await Task.find({ userId: userId.trim() }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: tasks.length, tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const deleted = await Task.findOneAndDelete({ taskId });

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { nurseName, floor, taskDescription, timeSlot, status } = req.body;

    const updatedTask = await Task.findOneAndUpdate(
      { taskId },
      { nurseName, floor, taskDescription, timeSlot, status },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.status(200).json({ success: true, message: "Task updated successfully", task: updatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
