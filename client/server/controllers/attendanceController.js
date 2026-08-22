const Attendance = require("../models/Attendance");

// Check in
const checkIn = async (req, res) => {
  try {
    const employeeId = req.user.id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingAttendance = await Attendance.findOne({
      employee: employeeId,
      date: today,
    });

    if (existingAttendance?.checkIn) {
      return res.status(400).json({
        message: "Already checked in today",
      });
    }

    const attendance =
      existingAttendance ||
      new Attendance({
        employee: employeeId,
        date: today,
      });

    attendance.checkIn = new Date();
    attendance.status = "Present";

    await attendance.save();

    res.status(200).json({
      message: "Check-in successful",
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to check in",
      error: error.message,
    });
  }
};

// Check out
const checkOut = async (req, res) => {
  try {
    const employeeId = req.user.id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendance = await Attendance.findOne({
      employee: employeeId,
      date: today,
    });

    if (!attendance) {
      return res.status(404).json({
        message: "Check-in record not found",
      });
    }

    if (!attendance.checkIn) {
      return res.status(400).json({
        message: "You have not checked in yet",
      });
    }

    if (attendance.checkOut) {
      return res.status(400).json({
        message: "Already checked out today",
      });
    }

    attendance.checkOut = new Date();

    await attendance.save();

    res.status(200).json({
      message: "Check-out successful",
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to check out",
      error: error.message,
    });
  }
};

// Get employee attendance
const getMyAttendance = async (req, res) => {
  try {
    const employeeId = req.user.id;

    const attendance = await Attendance.find({
      employee: employeeId,
    }).sort({ date: -1 });

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch attendance",
      error: error.message,
    });
  }
};

module.exports = {
  checkIn,
  checkOut,
  getMyAttendance,
};