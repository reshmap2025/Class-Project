const express = require("express");
const router = express.Router();
const {
  createTeam,
  getAllTeams,
  deleteTeam,
  updateTeam,
} = require("../controller/teamController");

router.post("/", createTeam);
router.get("/", getAllTeams);
router.delete("/:teamId", deleteTeam);
router.put("/:teamId", updateTeam);

module.exports = router;
