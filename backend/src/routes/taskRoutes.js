const express = require("express");
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} = require("../controllers/taskController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", getTasks);
router.post("/", authorize("admin", "sub-admin"), createTask);
router.put("/:id", authorize("admin", "sub-admin", "sales"), updateTask);
router.delete("/:id", authorize("admin", "sub-admin"), deleteTask);

module.exports = router;
