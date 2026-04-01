const express = require("express");
const Booking = require("../models/Booking");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// ── POST /api/bookings — guest creates booking ─────────────────────────────
router.post("/", protect, async (req, res) => {
  try {
    const {
      room, checkIn, checkOut, adults, children,
      rooms, totalPrice, nights, promoCode, specialRequests,
    } = req.body;

    if (!room || !checkIn || !checkOut || !totalPrice) {
      return res.status(400).json({ message: "Missing required booking fields" });
    }

    const booking = await Booking.create({
      user:        req.user.id,
      guestName:   req.user.name,
      guestEmail:  req.user.email,
      room,
      checkIn:     new Date(checkIn),
      checkOut:    new Date(checkOut),
      adults:      adults  || 1,
      children:    children || 0,
      rooms:       rooms   || 1,
      totalPrice,
      nights,
      promoCode:   promoCode || "",
      specialRequests: specialRequests || "",
    });

    res.status(201).json({ message: "Booking created successfully", booking });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ── GET /api/bookings/mine — guest sees their own bookings ─────────────────
router.get("/mine", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ── GET /api/bookings — admin sees all bookings ────────────────────────────
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = {};

    if (status && status !== "all") query.status = status;
    if (search) {
      query.$or = [
        { guestName:  { $regex: search, $options: "i" } },
        { guestEmail: { $regex: search, $options: "i" } },
        { room:       { $regex: search, $options: "i" } },
      ];
    }

    const bookings = await Booking.find(query).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ── PUT /api/bookings/:id — admin updates booking status ──────────────────
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking updated", booking });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ── DELETE /api/bookings/:id — guest cancels own booking ──────────────────
router.delete("/:id", protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Only owner or admin can cancel
    if (booking.user.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorised" });
    }

    booking.status = "cancelled";
    await booking.save();

    res.json({ message: "Booking cancelled" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ── GET /api/bookings/stats — admin dashboard stats ───────────────────────
router.get("/stats", protect, adminOnly, async (req, res) => {
  try {
    const total     = await Booking.countDocuments();
    const confirmed = await Booking.countDocuments({ status: "confirmed" });
    const pending   = await Booking.countDocuments({ status: "pending" });
    const cancelled = await Booking.countDocuments({ status: "cancelled" });

    const revenueResult = await Booking.aggregate([
      { $match: { status: { $in: ["confirmed", "completed"] } } },
      { $group: { _id: null, total: { $sum: "$totalPrice" } } },
    ]);
    const totalRevenue = revenueResult[0]?.total || 0;

    res.json({ total, confirmed, pending, cancelled, totalRevenue });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;