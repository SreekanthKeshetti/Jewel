const express = require("express");
const router = express.Router();
const {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
} = require("../controllers/appointmentController");
const { protect, admin } = require("../middleware/authMiddleware");

router
  .route("/")
  .post(createAppointment) // Public can book
  .get(protect, admin, getAppointments); // Only Admin can view list

router.route("/:id").put(protect, admin, updateAppointmentStatus);

module.exports = router;
