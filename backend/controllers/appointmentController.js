const asyncHandler = require("express-async-handler");
const Appointment = require("../models/appointmentModel");

// @desc    Create new appointment
// @route   POST /api/appointments
// @access  Public
const createAppointment = asyncHandler(async (req, res) => {
  const { name, email, phone, date, time, type, message } = req.body;

  const appointment = await Appointment.create({
    name,
    email,
    phone,
    date,
    time,
    type,
    message,
  });

  if (appointment) {
    res.status(201).json(appointment);
  } else {
    res.status(400);
    throw new Error("Invalid appointment data");
  }
});

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private/Admin
const getAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({}).sort({ createdAt: -1 }); // Newest first
  res.json(appointments);
});
// @desc    Update appointment status
// @route   PUT /api/appointments/:id
// @access  Private/Admin
const updateAppointmentStatus = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  if (appointment) {
    // Update status to whatever the admin sent (e.g., "Confirmed")
    appointment.status = req.body.status || appointment.status;

    const updatedAppointment = await appointment.save();
    res.json(updatedAppointment);
  } else {
    res.status(404);
    throw new Error("Appointment not found");
  }
});

module.exports = {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
};
