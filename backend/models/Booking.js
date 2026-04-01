const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    guestName:  { type: String, required: true },
    guestEmail: { type: String, required: true },
    room:       { type: String, required: true },
    checkIn:    { type: Date,   required: true },
    checkOut:   { type: Date,   required: true },
    adults:     { type: Number, required: true, default: 1 },
    children:   { type: Number, default: 0 },
    rooms:      { type: Number, default: 1 },
    totalPrice: { type: Number, required: true },
    nights:     { type: Number, required: true },
    promoCode:  { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
    specialRequests: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", BookingSchema);
