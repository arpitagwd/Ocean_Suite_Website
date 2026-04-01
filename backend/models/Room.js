const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true },
    type:        { type: String, required: true },
    description: { type: String, default: "" },
    bed:         { type: String, required: true },
    view:        { type: String, default: "" },
    floor:       { type: String, default: "" },
    size:        { type: String, default: "" },
    maxGuests:   { type: Number, required: true },
    price:       { type: Number, required: true },
    amenities:   [{ type: String }],
    inclusions:  [{ type: String }],
    images:      [{ type: String }],
    status: {
      type: String,
      enum: ["available", "occupied", "maintenance"],
      default: "available",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Room", RoomSchema);
