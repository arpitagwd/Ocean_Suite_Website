const mongoose = require("mongoose");
const dotenv   = require("dotenv");

dotenv.config();

const User    = require("./models/User");
const Room    = require("./models/Room");
const Booking = require("./models/Booking");
const Enquiry = require("./models/Enquiry");

const rooms = [
  {
    name:        "Ocean View Suite",
    type:        "Suite",
    description: "Luxury suite with sea-facing views, private balcony, and European decor.",
    bed:         "King Bed",
    view:        "Sea View",
    floor:       "4th – 6th Floor",
    size:        "45 m²",
    maxGuests:   3,
    price:       3500,
    status:      "available",
    amenities:   ["wifi", "ac", "tv", "coffee", "bath", "parking", "breakfast"],
    inclusions:  ["Daily Breakfast for 2", "Welcome Drink", "Airport Transfer", "Pool Access"],
  },
  {
    name:        "Terrace Suite",
    type:        "Suite",
    description: "Suite with direct access to a private terrace, ideal for unwinding under the Goan sky.",
    bed:         "King Bed",
    view:        "Terrace View",
    floor:       "3rd – 5th Floor",
    size:        "50 m²",
    maxGuests:   2,
    price:       4000,
    status:      "available",
    amenities:   ["wifi", "ac", "tv", "coffee", "bath", "breakfast"],
    inclusions:  ["Daily Breakfast for 2", "Welcome Drink", "Pool Access"],
  },
  {
    name:        "Family Suite",
    type:        "Family",
    description: "Ideal for families with lounge area, sea-facing terrace, and all modern amenities.",
    bed:         "Queen Bed + Extra Bed",
    view:        "Sea & Garden View",
    floor:       "5th – 7th Floor",
    size:        "80 m²",
    maxGuests:   6,
    price:       6500,
    status:      "available",
    amenities:   ["wifi", "ac", "tv", "coffee", "bath", "parking", "breakfast"],
    inclusions:  ["Breakfast for 4", "Kids Welcome Pack", "Airport Transfer", "Pool & Kids Club"],
  },
  {
    name:        "Garden View Suite",
    type:        "Suite",
    description: "Spacious suite with a private balcony and serene garden views — perfect for slow mornings.",
    bed:         "King Bed",
    view:        "Garden View",
    floor:       "2nd – 3rd Floor",
    size:        "40 m²",
    maxGuests:   2,
    price:       3000,
    status:      "available",
    amenities:   ["wifi", "ac", "tv", "coffee", "bath"],
    inclusions:  ["Daily Breakfast for 2", "Welcome Drink", "Pool Access"],
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(" Connected to MongoDB");

    // Clear existing data
    await User.deleteMany();
    await Room.deleteMany();
    await Booking.deleteMany();
    await Enquiry.deleteMany();
    console.log("  Cleared existing data");

    // Create admin user
    const admin = await User.create({
      firstName: "Anjali",
      lastName:  "Chhabra",
      email:     "admin@oceansuite.com",
      password:  "admin123",
      role:      "admin",
    });
    console.log(" Admin created — email: admin@oceansuite.com | password: admin123");

    // Create guest user
    const guest = await User.create({
      firstName: "Rajesh",
      lastName:  "Sharma",
      email:     "guest@example.com",
      password:  "guest123",
      role:      "guest",
    });
    console.log(" Guest created  — email: guest@example.com  | password: guest123");

    // Create rooms
    const createdRooms = await Room.insertMany(rooms);
    console.log(` ${createdRooms.length} rooms created`);

    // Create sample bookings
    await Booking.create([
      {
        user:       guest._id,
        guestName:  "Rajesh Sharma",
        guestEmail: "guest@example.com",
        room:       "Ocean View Suite",
        checkIn:    new Date("2025-04-10"),
        checkOut:   new Date("2025-04-14"),
        adults:     2,
        children:   0,
        rooms:      1,
        totalPrice: 14000,
        nights:     4,
        status:     "confirmed",
      },
      {
        user:       guest._id,
        guestName:  "Rajesh Sharma",
        guestEmail: "guest@example.com",
        room:       "Family Suite",
        checkIn:    new Date("2024-12-22"),
        checkOut:   new Date("2024-12-27"),
        adults:     4,
        children:   1,
        rooms:      1,
        totalPrice: 32500,
        nights:     5,
        status:     "completed",
      },
    ]);
    console.log("Sample bookings created");

    // Create sample enquiries
    await Enquiry.create([
      { name: "Arjun Patel",    email: "arjun@gmail.com",  subject: "Room Enquiry",         message: "Is the Ocean View Suite available in May?",              status: "unread" },
      { name: "Lisa Brown",     email: "lisa@yahoo.com",   subject: "Special Arrangements",  message: "We are celebrating our anniversary, any special packages?", status: "read"   },
      { name: "Ravi Kumar",     email: "ravi@hotmail.com", subject: "Airport Transfer",      message: "Do you provide airport pickup from Dabolim?",            status: "unread" },
    ]);
    console.log(" Sample enquiries created");

    console.log("\n Database seeded successfully!");
    console.log("─────────────────────────────────");
    console.log("Admin  → admin@oceansuite.com / admin123");
    console.log("Guest  → guest@example.com    / guest123");
    console.log("─────────────────────────────────");

    process.exit(0);
  } catch (err) {
    console.error(" Seed error:", err.message);
    process.exit(1);
  }
}

seed();