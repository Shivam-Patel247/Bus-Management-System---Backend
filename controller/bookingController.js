// const Booking = require("../model/booking");
const Booking = require("../model/booking");
const Bus = require("../model/bus");

//  const Booking = require("../models/booking");

// // ================= CREATE BOOKING =================
// exports.createBooking = async (req, res) => {
//   try {
//     const {
//       userId,
//       busId,
//       date,
//       seats,
//       passengers,
//       contactEmail,
//       contactPhone,
//       totalAmount,
//     } = req.body;

//     // Check if seats already booked
//     const existingBookings = await Booking.find({
//       busId,
//       date: new Date(date),
//       seats: { $in: seats },
//       status: { $ne: "Cancelled" },
//     });

//     if (existingBookings.length > 0) {
//       return res.status(400).json({
//         message: "One or more selected seats are already booked.",
//       });
//     }

//     const newBooking = new Booking({
//       userId,
//       busId,
//       date: new Date(date),
//       seats,
//       passengers,
//       contactEmail,
//       contactPhone,
//       totalAmount,
//       status: "Confirmed",
//     });

//     await newBooking.save();

//     res.status(201).json({
//       message: "Booking Confirmed",
//       booking: newBooking,
//     });

//   } catch (error) {
//     res.status(500).json({ msg: error.message });
//   }
// };

// createBooking
// BUG FIX #4: Now saves boardingStop and droppingStop from request body.
// ============================================================

exports.createBooking = async (req, res) => {
  try {
    console.log("createBooking");

    const userId = req.user.id;
    console.log("userId::::::::::::::::", userId);
    const {
      busId,
      date,
      boardingStop,
      droppingStop,
      seats,
      passengers,
      contactEmail,
      contactPhone,
      totalAmount,
    } = req.body;

    console.log("first attempt : ", req.body);

    const start = new Date(date);
    start.setHours(0, 0, 0, 0);

    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const existingBookings = await Booking.find({
      busId,
      date: { $gte: start, $lte: end },
      seats: { $in: seats },
      status: { $ne: "Cancelled" },
    });

    console.log("second attempt : ", existingBookings);

    if (existingBookings.length > 0) {
      return res.status(400).json({
        message: "One or more selected seats are already booked.",
      });
    }

    const newBooking = new Booking({
      userId,
      busId,
      date: new Date(date),
      boardingStop,
      droppingStop,
      seats,
      passengers,
      contactEmail,
      contactPhone,
      totalAmount,
      status: "Confirmed",
    });

    await newBooking.save();

    // ✅ Update booked seats
    await Bus.findByIdAndUpdate(busId, {
      $push: {
        bookedSeats: { $each: seats },
      },
    });

    return res.status(201).json({
      message: "Booking Confirmed",
      booking: newBooking,
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// exports.createBooking = async (req, res) => {
//   try {
//     const {
//       userId,
//       busId,
//       date,
//       boardingStop, // NEW
//       droppingStop, // NEW
//       seats,
//       passengers,
//       contactEmail,
//       contactPhone,
//       totalAmount,
//     } = req.body;

//     console.log("first attempt : ", req.body);
//     // Check if seats are already booked for this bus on this date
//     const start = new Date(date);
//     start.setHours(0, 0, 0, 0);

//     const end = new Date(date);
//     end.setHours(23, 59, 59, 999);

//      // Check if any of these seats are already booked on this date
//     const existingBookings = await Booking.find({
//       busId,
//       date: { $gte: start, $lte: end }, // ✅ PERFECT FIX
//       seats: { $in: seats },
//       status: { $ne: "Cancelled" },
//     });
//     console.log("second attempt : ", existingBookings);
//     if (existingBookings.length > 0) {
//       return res.status(400).json({
//         message: "One or more selected seats are already booked.",
//       });
//     }

//     const newBooking = new Booking({
//       userId,
//       busId,
//       date: new Date(date),
//       boardingStop, // NEW
//       droppingStop, // NEW
//       seats,
//       passengers,
//       contactEmail,
//       contactPhone,
//       totalAmount,
//       status: "Confirmed",
//     });

//     await newBooking.save();

//       res.status(201).json({
//         message: "Booking Confirmed",
//         booking: newBooking,
//       });
//     } catch (error) {
//       res.status(500).json({ msg: error.message });
//     }
//     // ✅ 🔥 IMPORTANT: Update booked seats in Bus
//     await Bus.findByIdAndUpdate(busId, {
//       $push: {
//         bookedSeats: { $each: seats },
//       },
//     });

//     res.status(201).json({
//       message: "Booking Confirmed",
//       booking: newBooking,
//     });
//   } catch (error) {
//     res.status(500).json({ msg: error.message });
//   }
// };

// // ================= GET ALL BOOKINGS =================

// exports.getbookingData = async (req, res) => {
//   try {
//     const bookings = await Booking.find().sort({ createdAt: -1 })
//      .populate("busId")   // 🔥 This is the fix
//       .sort({ createdAt: -1 });
//     res.status(200).json(bookings);
//   } catch (error) {
//     res.status(500).json({ msg: error.message });
//   }
// };

// getbookingData — for Admin: returns ALL bookings
// ============================================================
exports.getbookingData = async (req, res) => {
  try {
    // BUG FIX: Removed duplicate .sort() call (was called twice)
    const bookings = await Booking.find()
      .populate("busId")
      .sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// // ================= GET BOOKINGS WITH USER =================

// exports.getBookinguser = async (req, res) => {
//   try {
//     const bookings = await Booking.find()
//       .populate("busId")   // fetch bus details
//       .sort({ createdAt: -1 });

//     res.status(200).json(bookings);
//   } catch (error) {
//     res.status(500).json({ msg: error.message });
//   }
// };

// ============================================================
// BUG FIX #5: getBookinguser was identical to getbookingData — it did not
// filter by user at all. Fixed to actually filter by userId from params.
// ============================================================
exports.getBookinguser = async (req, res) => {
  try {
    const { userId } = req.params; // Pass userId in URL: /booking/user/:userId

    const bookings = await Booking.find({ userId })
      .populate("busId")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// // ================= CANCEL BOOKING =================

// exports.cancleBooking = async (req, res) => {
//   try {
//     const bookingId = req.params.id;

//     await Booking.findByIdAndUpdate(bookingId, {
//       status: "Cancelled",
//     });

//     res.status(200).json({
//       message: "Booking Cancelled Successfully",
//     });

//   } catch (error) {
//     res.status(500).json({ msg: error.message });
//   }
// };

// ============================================================
// cancleBooking
// ============================================================
exports.cancleBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status: "Cancelled" },
      { new: true },
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({
      message: "Booking Cancelled Successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
