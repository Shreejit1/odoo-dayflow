const express = require("express");

const {
  checkIn,
  checkOut,
  getMyAttendance,
} = require("../controllers/attendanceController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/check-in", authMiddleware, checkIn);
router.post("/check-out", authMiddleware, checkOut);
router.get("/my-attendance", authMiddleware, getMyAttendance);

module.exports = router;