const express = require("express");
const router = express.Router();

const {
  createProject,
  getAllProjects,
  deleteProject,
  updateProject,
} = require("../controller/projectController");

router.post("/", createProject);
router.get("/", getAllProjects);
router.delete("/:projectId", deleteProject);
router.put("/:projectId", updateProject);

module.exports = router;
