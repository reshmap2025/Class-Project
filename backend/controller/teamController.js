
const Team = require("../models/Team");


exports.createTeam = async (req, res) => {
  try {
    const { teamName, teamLead, members } = req.body;

    if (!teamName || !teamLead) {
      return res.status(400).json({
        success: false,
        message: "Team name and team lead name are required",
      });
    }

    if (members !== undefined && !Array.isArray(members)) {
      return res.status(400).json({
        success: false,
        message: "Members must be an array",
      });
    }

    const memberNames = (members || [])
      .map((name) => String(name).trim())
      .filter(Boolean);

    const teamId = "TM-" + Date.now();

    const newTeam = await Team.create({
      teamId,
      teamName: teamName.trim(),
      teamLead: teamLead.trim(),
      members: memberNames,
    });

    res.status(201).json({
      success: true,
      message: "Team registered successfully",
      team: newTeam,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



exports.getAllTeams = async (req, res) => {
  try {
    const teams = await Team.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: teams.length,
      teams,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



exports.deleteTeam = async (req, res) => {
  try {
    const { teamId } = req.params;

    const deleted = await Team.findOneAndDelete({ teamId });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Team deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



exports.updateTeam = async (req, res) => {
  try {
    const { teamId } = req.params;
    const { teamName, teamLead, members } = req.body;

    const team = await Team.findOne({ teamId });

    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }

    if (teamName !== undefined) {
      team.teamName = teamName.trim();
    }

    if (teamLead !== undefined) {
      team.teamLead = teamLead.trim();
    }

    if (members !== undefined) {
      if (!Array.isArray(members)) {
        return res.status(400).json({
          success: false,
          message: "Members must be an array",
        });
      }

      team.members = members
        .map((name) => String(name).trim())
        .filter(Boolean);
    }

    await team.save();

    res.status(200).json({
      success: true,
      message: "Team updated successfully",
      team,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
