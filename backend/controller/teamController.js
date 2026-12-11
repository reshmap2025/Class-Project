const Team = require("../models/Team");

exports.createTeam = async (req, res) => {
  try {
    const { teamName, teamLead, department, members } = req.body;

    if (!teamName || !teamLead || !department || !members) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const teamId = "TM-" + Math.floor(1000 + Math.random() * 9000);

    const newTeam = await Team.create({
      teamId,
      teamName,
      teamLead,
      department,
      members,
    });

    res.status(201).json({ success: true, message: "Team registered successfully", team: newTeam });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllTeams = async (req, res) => {
  try {
    const teams = await Team.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: teams.length, teams });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteTeam = async (req, res) => {
  try {
    const { teamId } = req.params;
    const deleted = await Team.findOneAndDelete({ teamId });

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Team not found" });
    }

    res.status(200).json({ success: true, message: "Team deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateTeam = async (req, res) => {
  try {
    const { teamId } = req.params;
    const { teamName, teamLead, department, members } = req.body;

    const updatedTeam = await Team.findOneAndUpdate(
      { teamId },
      { teamName, teamLead, department, members },
      { new: true }
    );

    if (!updatedTeam) {
      return res.status(404).json({ success: false, message: "Team not found" });
    }

    res.status(200).json({ success: true, message: "Team updated successfully", team: updatedTeam });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
