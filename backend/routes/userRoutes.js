const express = require("express");
const router = express.Router();
const {
  authUser,
  registerUser,
  getUserProfile,
  getUsers,
  deleteUser,
  updateUserProfile,
} = require("../controllers/userController");
const { protect, admin } = require("../middleware/authMiddleware");

// Route for Registration (POST /api/users)
router.post("/", registerUser);
// 2. List Users (GET /api/users) - Admin Only
// This was likely causing the error if the '/' was missing
router.get("/", protect, admin, getUsers);
router.put("/profile", protect, updateUserProfile);
// Route for Login (POST /api/users/login)
router.post("/login", authUser);
router.get("/profile", protect, getUserProfile);

// Route for Profile (GET /api/users/profile) - PROTECTED
router.route("/profile").get(protect, getUserProfile);

router.delete("/:id", protect, admin, deleteUser);

module.exports = router;
