
import express from "express";
import mongoose from "mongoose";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// GET HOSPITAL DASHBOARD STATISTICS
router.get("/statistics", protect, async (req, res) => {
  try {
    const db = mongoose.connection.db;

    const [
      totalPatients,
      totalDoctors,
      totalAppointments,
      pendingAppointments,
      completedAppointments,
      todayAppointments,
      appointments
    ] = await Promise.all([

      // Total patients
      db.collection("patients").countDocuments(),

      // Total doctors
      db.collection("doctors").countDocuments(),

      // Total appointments
      db.collection("appointments").countDocuments(),

      // Pending appointments
      db.collection("appointments").countDocuments({
        status: "Pending"
      }),

      // Completed appointments
      db.collection("appointments").countDocuments({
        status: "Completed"
      }),

      // Today's appointments
      db.collection("appointments").countDocuments({
        date: {
          $gte: new Date(new Date().setHours(0, 0, 0, 0)),
          $lt: new Date(new Date().setHours(24, 0, 0, 0))
        }
      }),

      // Recent appointments
      db.collection("appointments")
        .find({})
        .sort({ createdAt: -1 })
        .limit(5)
        .toArray()
    ]);

    res.status(200).json({
      totalPatients,
      totalDoctors,
      totalAppointments,
      pendingAppointments,
      completedAppointments,
      todayAppointments,
      appointments
    });

  } catch (error) {
    console.error("Dashboard Error:", error);

    res.status(500).json({
      message: "Unable to load dashboard statistics"
    });
  }
});

export default router;
