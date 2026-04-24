const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    licenseNumber: { type: String, required: true, unique: true },
    phone: { type: Number, required: true },
    experience: { type: Number, required: true }, // in year
    status: {
      type: String,
      enum: ["Active", "on Leave"],
      default: "Active",
    },
    rating: { type: Number, default: 5.0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Driver", driverSchema);
