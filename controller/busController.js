// const Booking = require("../model/booking");
// const bus = require("../model/bus");
// const Bus = require("../model/bus");
// const Booking = require("../model/booking");
// const Bus = require("../model/bus");
// const BusRoute = require("../model/busRoute");
const Bus = require("../model/bus");
const BusRoute = require("../model/busRoute");
const Booking = require("../model/booking");

// //  {============================================= createBus ===============================================}

// exports.createBus = async (req, res) => {
//   try {
//     const data = req.body;

//     // If driverId is an empty string, remove it so MongoDB doesn't fail casting
//     if (data.driverId === "") {
//       delete data.driverId;
//     }

//     const busRouteData = new Bus(data);
//     await busRouteData.save();

//     res.status(201).json({
//       msg: "Bus route created successfully",
//       data: busRouteData,
//     });
//   } catch (error) {
//     console.log("DB Error:", error); // Log the actual error to your terminal
//     res.status(500).json({ msg: error.message });
//   }
// };

// ============================================================
// createBus
// ============================================================
exports.createBus = async (req, res) => {
  try {
    const data = req.body;

    if (data.driverId === "") {
      delete data.driverId;
    }

    const newBus = new Bus(data);
    await newBus.save();

    res.status(201).json({
      msg: "Bus created successfully",
      data: newBus,
    });
  } catch (error) {
    console.log("DB Error:", error);
    res.status(500).json({ msg: error.message });
  }
};

//  {========================================  getAllBuses =================================================}

// exports.getAllBuses = async (req, res) => {
//   try {
//     const busget = await Bus.find()
//       .populate("routeId")
//       .populate("driverId")
//       .sort({ createdAt: -1 });
//     res.json(busget);
//   } catch (error) {
//     res.status(400).json({ msg: error.message });
//   }
// };

// ============================================================
// getAllBuses
// ============================================================
exports.getAllBuses = async (req, res) => {
  try {
    const buses = await Bus.find()
      .populate("routeId")
      .populate("driverId")
      .sort({ createdAt: -1 });
    res.json(buses);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// Bus.find({}, "busName operator type driverId -_id")

// const busget = await Bus.find({}, "busName operator type")
//   .populate({
//     path: "driverId",
//     select: "name -_id",
//     transform: (doc) => doc?.name   // return only name value
//   });

// // { ========================================================= searchBuses ===================================================}

// // exports.searchBuses = async (req, res) => {
// //   try {
// //     const { from, to, date } = req.body;

// //     console.log("From:", from);
// //     console.log("To:", to);
// //     console.log("Date:", date);

// //     if (!from || !to || !date) {
// //       return res.status(400).json({ message: "Missing search parameters" });
// //     }

// //     // 1️⃣ Find route
// //     const route = await BusRoute.findOne({
// //       from: from,
// //       to: to
// //     });

// //     if (!route) {
// //       return res.status(404).json({ message: "Route not found" });
// //     }

// //     console.log("Route Found:", route._id);

// //     // 2️⃣ Find buses for that route
// //     const buses = await Bus.find({
// //       routeId: route._id
// //     }).populate("driverId", "name rating")
// //       .populate("routeId");

// //     // 3️⃣ Check booked seats
// //     const busesWithAvailability = await Promise.all(
// //       buses.map(async (bus) => {

// //         const bookings = await Booking.find({
// //           busId: bus._id,
// //           date: new Date(date),
// //           status: { $ne: "Cancelled" }
// //         });

// //         const bookedSeats = bookings.flatMap(b => b.seats);

// //         return {
// //           ...bus.toObject(),
// //           bookedSeats
// //         };
// //       })
// //     );

// //     res.status(200).json({
// //       msg: "Buses found",
// //       bus: busesWithAvailability
// //     });

// //   } catch (error) {
// //     console.log("ERROR:", error);
// //     res.status(500).json({
// //       message: "Error searching buses",
// //       error: error.message
// //     });
// //   }
// // };
// exports.searchBuses = async (req, res) => {
//   try {
//     const { from, to, date } = req.body;

//     if (!from || !to || !date) {
//       return res.status(400).json({ message: "Missing search parameters" });
//     }

//     // Find all routes that contain BOTH from and to as stops,
//     // and where from's order is LESS than to's order (correct direction)
//     const routes = await BusRoute.find({
//       "stops.name": { $all: [from, to] }
//     });

//     // Filter: from must come before to in the stop order
//     const validRoutes = routes.filter(route => {
//       const fromStop = route.stops.find(s => s.name === from);
//       const toStop   = route.stops.find(s => s.name === to);
//       return fromStop && toStop && fromStop.order < toStop.order;
//     });

//     if (validRoutes.length === 0) {
//       return res.status(404).json({ message: "No routes found for this journey" });
//     }

//     const routeIds = validRoutes.map(r => r._id);

//     // Find buses running on any of these routes
//     const buses = await Bus.find({ routeId: { $in: routeIds } })
//       .populate("routeId")
//       .populate("driverId", "name rating");

//     // Attach booked seats + calculate fare for the from→to segment
//     const busesWithDetails = await Promise.all(
//       buses.map(async (bus) => {
//         const bookings = await Booking.find({
//           busId: bus._id,
//           date: new Date(date),
//           status: { $ne: "Cancelled" },
//         });

//         const bookedSeats = bookings.flatMap(b => b.seats);

//         // Calculate fare: difference between the two stops
//         const route = bus.routeId; // populated
//         const fromStop = route.stops.find(s => s.name === from);
//         const toStop   = route.stops.find(s => s.name === to);
//         const fare = toStop.fareFromOrigin - fromStop.fareFromOrigin;

//         return {
//           ...bus.toObject(),
//           bookedSeats,
//           fare,                    // price for this specific journey segment
//           boardingStop: fromStop,
//           droppingStop: toStop,
//         };
//       })
//     );

//     res.status(200).json({ msg: "Buses found", bus: busesWithDetails });

//   } catch (error) {
//     console.error("Search error:", error);
//     res.status(500).json({ message: "Error searching buses", error: error.message });
//   }
// };

// ============================================================
// BUG FIX #1: searchBuses — was doing exact from/to match on BusRoute.
// Now searches for routes where BOTH from and to exist as stop names,
// and from's order index is less than to's order index (correct direction).
// Also calculates the correct fare for the specific from→to segment.
// ============================================================
// exports.searchBuses = async (req, res) => {
//   try {
//     const { from, to, date } = req.body;

//     if (!from || !to || !date) {
//       return res.status(400).json({ message: "Missing search parameters" });
//     }

//     // Step 1: Find all routes that contain BOTH stop names
//     const routes = await BusRoute.find({
//       "stops.name": { $all: [from, to] },
//     });

//     if (routes.length === 0) {
//       return res
//         .status(404)
//         .json({ message: "No routes found for this journey" });
//     }

//     // Step 2: Filter routes where 'from' comes before 'to' in stop order
//     const validRoutes = routes.filter((route) => {
//       const fromStop = route.stops.find((s) => s.name === from);
//       const toStop = route.stops.find((s) => s.name === to);
//       return fromStop && toStop && fromStop.order < toStop.order;
//     });

//     if (validRoutes.length === 0) {
//       return res
//         .status(404)
//         .json({ message: "No routes found in that direction" });
//     }

//     const routeIds = validRoutes.map((r) => r._id);

//     // Step 3: Find buses running on any of these valid routes
//     const buses = await Bus.find({ routeId: { $in: routeIds } })
//       .populate("routeId")
//       .populate("driverId", "name rating");

//     console.log("buses : ", buses);
//     const selectedDate = new Date(date);
//     const startOfDay = new Date(selectedDate);
//     startOfDay.setHours(0, 0, 0, 0);

//     const endOfDay = new Date(selectedDate);
//     endOfDay.setHours(23, 59, 59, 999);
//     // Step 4: For each bus, get booked seats and calculate fare
//     const busesWithDetails = await Promise.all(
//       buses.map(async (bus) => {
//         const bookings = await Booking.find({
//           busId: bus._id,
//           // date: new Date(date),
//           // date: new Date().toISOString().split("T")[0],
//           date: {
//             $gte: startOfDay,
//             $lte: endOfDay,
//           },
//           status: { $ne: "Cancelled" },
//         });
//         console.log("Incoming:", { from, to, date });

//         console.log("bookings : ", bookings);

//         const bookedSeats = bookings.flatMap((b) => b.seats);
//         console.log("bookedSeats : ", bookedSeats);

//         // Calculate fare for this specific from→to segment
//         const route = bus.routeId; // populated
//         const fromStop = route.stops.find((s) => s.name === from);
//         const toStop = route.stops.find((s) => s.name === to);
//         const fare = toStop.fareFromOrigin - fromStop.fareFromOrigin;

//         // Calculate available seats
//         const availableSeats = bus.totalSeats - bookedSeats.length;

//         return {
//           ...bus.toObject(),
//           bookedSeats,
//           availableSeats,
//           fare, // price for this specific journey segment
//           boardingStop: fromStop,
//           droppingStop: toStop,
//         };
//       }),
//     );

//     res.status(200).json({
//       msg: "Buses found",
//       bus: busesWithDetails,
//     });
//   } catch (error) {
//     console.error("Search error:", error);
//     res
//       .status(500)
//       .json({ message: "Error searching buses", error: error.message });
//   }
// };

exports.searchBuses = async (req, res) => {
  try {
    const { from, to, date } = req.body;

    if (!from || !to || !date) {
      return res.status(400).json({ message: "Missing search parameters" });
    }

    const fromLower = from.toLowerCase().trim();
    const toLower = to.toLowerCase().trim();

    // Step 1: Find routes (case-insensitive)
    const routes = await BusRoute.find();

    // Step 2: Filter routes manually (case-insensitive + order check)
    const validRoutes = routes.filter((route) => {
      const fromStop = route.stops.find(
        (s) => s.name.toLowerCase() === fromLower
      );

      const toStop = route.stops.find(
        (s) => s.name.toLowerCase() === toLower
      );

      return fromStop && toStop && fromStop.order < toStop.order;
    });

    if (validRoutes.length === 0) {
      return res.status(404).json({
        message: "No routes found for this journey",
      });
    }

    const routeIds = validRoutes.map((r) => r._id);

    // Step 3: Find buses
    const buses = await Bus.find({ routeId: { $in: routeIds } })
      .populate("routeId")
      .populate("driverId", "name rating");

    const selectedDate = new Date(date);
    const startOfDay = new Date(selectedDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(selectedDate);
    endOfDay.setHours(23, 59, 59, 999);

    // Step 4: Process buses
    const busesWithDetails = await Promise.all(
      buses.map(async (bus) => {
        const bookings = await Booking.find({
          busId: bus._id,
          date: { $gte: startOfDay, $lte: endOfDay },
          status: { $ne: "Cancelled" },
        });

        const bookedSeats = bookings.flatMap((b) => b.seats);

        const route = bus.routeId;

        const fromStop = route.stops.find(
          (s) => s.name.toLowerCase() === fromLower
        );

        const toStop = route.stops.find(
          (s) => s.name.toLowerCase() === toLower
        );

        const fare =
          toStop.fareFromOrigin - fromStop.fareFromOrigin;

        const availableSeats =
          bus.totalSeats - bookedSeats.length;

        return {
          ...bus.toObject(),
          bookedSeats,
          availableSeats,
          fare,
          boardingStop: fromStop,
          droppingStop: toStop,
        };
      })
    );

    res.status(200).json({
      msg: "Buses found",
      bus: busesWithDetails,
    });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({
      message: "Error searching buses",
      error: error.message,
    });
  }
};

// // {=================================================== Get Single Bus Details ===========================================}

// exports.getBusById = async (req, res) => {
//   try {
//     const bus = await Bus.findById(req.params.id);

//     if (!bus) {
//       return res.status(404).json({ message: "Bus not found" });
//     }

//     res.status(200).json(bus);
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// ============================================================
// getBusById
// ============================================================
exports.getBusById = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id).populate("routeId");

    if (!bus) {
      return res.status(404).json({ message: "Bus not found" });
    }

    res.status(200).json(bus);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// // {=================================================== deleteBus =================================================}

// exports.deleteBus = async (req, res) => {
//   try {
//     const busId = req.params.id;
//     await Bus.findByIdAndDelete(busId);
//     res.status(200).json({ msg: "bus deleted" });
//   } catch (error) {
//     res.status(400).json({ msg: error.message });
//   }
// };

// ============================================================
// deleteBus
// ============================================================
exports.deleteBus = async (req, res) => {
  try {
    const busId = req.params.id;
    await Bus.findByIdAndDelete(busId);
    res.status(200).json({ msg: "Bus deleted" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// // {================================================ updateBusdata ==============================================}

// exports.updateBusdata = async (req, res) => {
//   try {
//     const busId = req.params.id;
//     const upadatedata = await Bus.findByIdAndUpdate(busId, req.body, {
//       new: true,
//     });
//     res.status(200).json(upadatedata);
//   } catch (error) {
//     res.status(400).json({ msg: error.message });
//   }
// };

// ============================================================
// updateBusdata
// ============================================================
exports.updateBusdata = async (req, res) => {
  try {
    const busId = req.params.id;
    const updated = await Bus.findByIdAndUpdate(busId, req.body, { new: true });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// exports.getBuses = async (req, res) => {
//   try {
//     const busget = await Bus.findOne()
//       .populate("routeId")
//       .populate("driverId")
//       .sort({ createdAt: -1 });
//     res.json(busget);
//   } catch (error) {
//     res.status(400).json({ msg: error.message });
//   }
// };

// ============================================================
// BUG FIX #6: getBuses was using findOne() — returns only 1 bus.
// Changed to find() so all buses are returned.
// ============================================================
exports.getBuses = async (req, res) => {
  try {
    const buses = await Bus.find() // was: Bus.findOne()
      .populate("routeId")
      .populate("driverId")
      .sort({ createdAt: -1 });
    res.json(buses);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};
