const mongoose = require("mongoose");

const appointmentSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    date: { type: String, required: true }, // Keeping string for simplicity (YYYY-MM-DD)
    time: { type: String, required: true },
    type: {
      type: String,
      required: true,
      enum: ["In-Store Visit", "Video Consultation"],
      default: "In-Store Visit",
    },
    message: { type: String },
    status: {
      type: String,
      default: "Pending",
      enum: ["Pending", "Confirmed", "Completed"],
    },
  },
  { timestamps: true }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);
module.exports = Appointment;
