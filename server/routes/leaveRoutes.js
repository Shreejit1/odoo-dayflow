const express = require("express");

const {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus,
} = require("../controllers/leaveController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Employee
router.post(
  "/",
  authMiddleware,
  applyLeave
);

// Employee
router.get(
  "/my-leaves",
  authMiddleware,
  getMyLeaves
);

// HR/Admin only
router.get(
  "/all",
  authMiddleware,
  roleMiddleware("hr", "admin"),
  getAllLeaves
);

// HR/Admin only
router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("hr", "admin"),
  updateLeaveStatus
);

module.exports = router;