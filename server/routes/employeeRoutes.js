const express = require("express");

const {
  updateProfile,
  getAllEmployees,
} = require("../controllers/employeeController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Employee can update their own profile
router.put(
  "/profile",
  authMiddleware,
  updateProfile
);

// HR/Admin can view all employees
router.get(
  "/all",
  authMiddleware,
  roleMiddleware("hr", "admin"),
  getAllEmployees
);

module.exports = router;