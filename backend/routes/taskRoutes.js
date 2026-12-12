
const express = require("express");
const router = express.Router();

const {
  createTask,
  getAllTasks,
  getTasksByUserId,
  deleteTask,
  updateTask,
} = require("../controller/taskController");


router.post("/", createTask);


router.get("/", getAllTasks);


router.get("/:userId", getTasksByUserId);


router.put("/:taskId", updateTask);


router.delete("/:taskId", deleteTask);

module.exports = router;
