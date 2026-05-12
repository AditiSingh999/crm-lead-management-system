const express = require("express");
const {
  getLeads,
  createLead,
  updateLead,
  deleteLead
} = require("../controllers/leadController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", getLeads);
router.post("/", authorize("admin", "sub-admin", "sales"), createLead);
router.put("/:id", authorize("admin", "sub-admin", "sales"), updateLead);
router.delete("/:id", authorize("admin", "sub-admin"), deleteLead);

module.exports = router;
