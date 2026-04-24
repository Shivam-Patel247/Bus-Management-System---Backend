// model/booking.js

// const passengerSchema = new mongoose.Schema({
//   seatNumber: { type: String, required: true },
//   name: { type: String, required: true },
//   age: { type: Number, required: true },
//   gender: {
//     type: String,
//     enum: ["Male", "Female", "Other"],
//     required: true,
//   },
// });
// const bookingSchema = new mongoose.Schema({
//   userId:       { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
//   busId:        { type: mongoose.Schema.Types.ObjectId, ref: "Bus",  required: true  },
//   date:         { type: Date,   required: true },
//   boardingStop: { type: String, required: true },   // e.g. "Vapi"
//   droppingStop: { type: String, required: true },   // e.g. "Mumbai"
//   seats:        [{ type: String, required: true }],
//   totalAmount:  { type: Number, required: true },
//   contactEmail: { type: String, required: true },
//   contactPhone: { type: Number, required: true },
//   passengers:   [passengerSchema],
//   status: {
//     type: String,
//     enum: ["Confirmed", "Cancelled", "Pending"],
//     default: "Confirmed",
//   },
// }, { timestamps: true });













// const mongoose = require("mongoose");

// const passengerSchema = new mongoose.Schema({
//   seatNumber: { type: String, required: true },
//   name: { type: String, required: true },
//   age: { type: Number, required: true },
//   gender: {
//     type: String,
//     enum: ["Male", "Female", "Other"],
//     required: true,
//   },
// });

// const bookingSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: false,
//     },
//     busId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Bus",
//       required: true,
//     },
//     date: {
//       type: Date,
//       required: true,
//     },
//     seats: [{ type: String, required: true }],
//     totalAmount: { type: Number, required: true },
//     contactEmail: { type: String, required: true },
//     contactPhone: { type: Number, required: true },
//     passengers: [passengerSchema],
//     status: {
//       type: String,
//       enum: ["Confirmed", "Cancelled", "Pending"],
//       default: "Confirmed",
//     },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("bookings", bookingSchema);













const mongoose = require("mongoose");

const passengerSchema = new mongoose.Schema({
  seatNumber: { type: String, required: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
    required: true,
  },
});

// BUG FIX #4: Added boardingStop and droppingStop fields.
// Without these, we don't know where on the route the passenger boarded/alighted.
// Required for fare accuracy and future seat availability by segment logic.
const BookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    busId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bus",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    boardingStop: { type: String, required: true }, // e.g. "Vapi"
    droppingStop: { type: String, required: true }, // e.g. "Mumbai"
    seats: [{ type: String, required: true }],
    totalAmount: { type: Number, required: true },
    // contactEmail: { type: String, required: true },
    // contactPhone: { type: Number, required: true },
    passengers: [passengerSchema],
    status: {
      type: String,
      enum: ["Confirmed", "Cancelled", "Pending"],
      default: "Confirmed",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("bookings", BookingSchema);
