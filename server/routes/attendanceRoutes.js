const express = require("express");

const {
  checkIn,
  checkOut,
  getMyAttendance,
  getAllAttendance,
} = require("../controllers/attendanceController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Employee
router.post(
  "/check-in",
  authMiddleware,
  checkIn
);

// Employee
router.post(
  "/check-out",
  authMiddleware,
  checkOut
);

// Employee
router.get(
  "/my-attendance",
  authMiddleware,
  getMyAttendance
);

// HR/Admin
router.get(
  "/all",
  authMiddleware,
  roleMiddleware("hr", "admin"),
  getAllAttendance
);

module.exports = router;