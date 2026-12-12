
const Task = require("../models/Task");
const Project = require("../models/Project");
const Team = require("../models/Team");

exports.createTask = async (req, res) => {
  try {
    const {
      project,
      team,
      assignedTo,
      title,
      description,
      deadline,
      status,
    } = req.body;

    if (!project || !team || !assignedTo || !title || !description || !deadline) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const projectExists = await Project.findById(project);

    if (!projectExists) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (!projectExists.team || projectExists.team.toString() !== team) {
      return res.status(400).json({
        success: false,
        message: "Selected team is not assigned to this project",
      });
    }

    const teamExists = await Team.findById(team);

    if (!teamExists) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }

    const teamNames = [
      teamExists.teamLead,
      ...(teamExists.members || []),
    ].map((name) => name.trim().toLowerCase());

    if (!teamNames.includes(assignedTo.trim().toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: "Assigned person must belong to the selected team",
      });
    }

    const taskId = "T-" + Math.floor(1000 + Math.random() * 9000);

    const newTask = await Task.create({
      taskId,
      project,
      team,
      assignedTo: assignedTo.trim(),
      title,
      description,
      deadline,
      status: status || "Pending",
    });

    const populatedTask = await Task.findById(newTask._id)
      .populate("project", "projectId projectName")
      .populate("team", "teamId teamName");

    res.status(201).json({
      success: true,
      message: "Task assigned successfully",
      task: populatedTask,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("project", "projectId projectName")
      .populate("team", "teamId teamName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


exports.getTasksByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const tasks = await Task.find({ assignedTo: userId })
      .populate("project", "projectId projectName")
      .populate("team", "teamId teamName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


exports.deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const deleted = await Task.findOneAndDelete({ taskId });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


exports.updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { title, description, deadline, status } = req.body;

    const updatedTask = await Task.findOneAndUpdate(
      { taskId },
      { title, description, deadline, status },
      { new: true, runValidators: true }
    )
      .populate("project", "projectId projectName")
      .populate("team", "teamId teamName");

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
