
const Project = require("../models/Project");
const Team = require("../models/Team");


exports.createProject = async (req, res) => {
  try {
    const { projectName, description, team, status } = req.body;

    if (!projectName || !description || !team) {
      return res.status(400).json({
        success: false,
        message: "Project name, description and team are required",
      });
    }

    const teamExists = await Team.findById(team);

    if (!teamExists) {
      return res.status(404).json({
        success: false,
        message: "Selected team not found",
      });
    }

    const projectId = "P-" + Date.now();

    const newProject = await Project.create({
      projectId,
      projectName,
      description,
      team,
      status: status || "Active",
    });

    const populatedProject = await Project.findById(newProject._id)
      .populate("team", "teamId teamName teamLead members");

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project: populatedProject,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



exports.getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate("team", "teamId teamName teamLead members")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



exports.deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const deleted = await Project.findOneAndDelete({ projectId });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



exports.updateProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { projectName, description, team, status } = req.body;

    const updateData = {};

    if (projectName !== undefined) updateData.projectName = projectName;
    if (description !== undefined) updateData.description = description;
    if (status !== undefined) updateData.status = status;

    if (team !== undefined) {
      const teamExists = await Team.findById(team);

      if (!teamExists) {
        return res.status(404).json({
          success: false,
          message: "Selected team not found",
        });
      }

      updateData.team = team;
    }

    const updatedProject = await Project.findOneAndUpdate(
      { projectId },
      updateData,
      { new: true, runValidators: true }
    ).populate("team", "teamId teamName teamLead members");

    if (!updatedProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project: updatedProject,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
