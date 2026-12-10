const express = require("express");
const router = express.Router();
const {
  createTask,
  getTasksByUserId,
  deleteTask,
  updateTask,
} = require("../controller/taskController");

router.post("/", createTask);
router.get("/:userId", getTasksByUserId);
router.delete("/:taskId", deleteTask);
router.put("/:taskId", updateTask);

module.exports = router;
