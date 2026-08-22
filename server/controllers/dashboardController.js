const User = require("../models/User");
const Attendance = require("../models/Attendance");
const Leave = require("../models/Leave");

const getHRStats = async (req, res) => {
  try {
    // Total employees
    const totalEmployees = await User.countDocuments({
      role: "employee",
    });

    // Today's date
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // Today's attendance
    const presentToday = await Attendance.countDocuments({
      date: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
    });

    // Absent employees
    const absentToday = Math.max(
      totalEmployees - presentToday,
      0
    );

    // Leave statistics
    const pendingLeaves = await Leave.countDocuments({
      status: "Pending",
    });

    const approvedLeaves = await Leave.countDocuments({
      status: "Approved",
    });

    const rejectedLeaves = await Leave.countDocuments({
      status: "Rejected",
    });

    res.status(200).json({
      totalEmployees,
      presentToday,
      absentToday,
      pendingLeaves,
      approvedLeaves,
      rejectedLeaves,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch HR statistics",
      error: error.message,
    });
  }
};

module.exports = {
  getHRStats,
};