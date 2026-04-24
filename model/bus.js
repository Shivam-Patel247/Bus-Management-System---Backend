const mongoose = require("mongoose");

const busSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    operator: { type: String, required: true },
    type: {
      type: String,
      enum: ["Sleeper", "Seater", "Semi-sleeper", "Volvo AC"],
      required: true,
    },

    routeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BusRoute",
      required: true,
    },
    departureTime: { type: String, required: true },
    arrivalTime: { type: String, required: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true },
    rating: { type: Number, default: 0 },
    amenities: [{ type: String }],
    totalSeats: { type: Number, required: true },
    // bookedSeats: [{ type: String, default: [] }],
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      required: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Bus", busSchema);
