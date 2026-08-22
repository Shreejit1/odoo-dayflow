const express = require("express");

const {
  getHRStats,
} = require("../controllers/dashboardController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.get(
  "/hr-stats",
  authMiddleware,
  roleMiddleware("hr", "admin"),
  getHRStats
);

module.exports = router;