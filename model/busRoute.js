const mongoose = require("mongoose");

// BUG FIX #2: stops was [String] with no order or fare data.
// Now each stop has name, order index, fare from origin, and times.
const stopSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    order: { type: Number, required: true }, // 0 = origin, last = destination
    fareFromOrigin: { type: Number, required: true }, // cumulative fare from first stop
    arrivalTime: { type: String, default: "" }, // e.g. "08:00"
    departureTime: { type: String, default: "" }, // e.g. "08:10"
  },
  { _id: false }
);

const routeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // e.g. "Surat - Mumbai Express"
    totalDistance: { type: Number, required: true },
    stops: [stopSchema], // ordered list of all stops on this route
  },
  { timestamps: true }
);

module.exports = mongoose.model("BusRoute", routeSchema);

/*
  EXAMPLE DOCUMENT to create for Surat → Mumbai:
  {
    name: "Surat - Mumbai Express",
    totalDistance: 280,
    stops: [
      { name: "Surat",   order: 0, fareFromOrigin: 0,   departureTime: "07:00" },
      { name: "Vapi",    order: 1, fareFromOrigin: 150, departureTime: "08:30" },
      { name: "Valsad",  order: 2, fareFromOrigin: 200, departureTime: "09:00" },
      { name: "Navsari", order: 3, fareFromOrigin: 230, departureTime: "09:30" },
      { name: "Mumbai",  order: 4, fareFromOrigin: 400, departureTime: "12:00" }
    ]
  }

  Now a user searching "Vapi → Mumbai" will find this route because:
  - "Vapi" exists in stops (order 1)
  - "Mumbai" exists in stops (order 4)
  - order 1 < order 4 → correct direction ✓
  - fare = 400 - 150 = ₹250
*/



// ====================================
// // model/busRoute.js
// const mongoose = require("mongoose");

// const stopSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   order: { type: Number, required: true },       // 0 = origin, last = destination
//   fareFromOrigin: { type: Number, required: true }, // cumulative fare from first stop
//   arrivalTime: { type: String },                 // e.g. "08:00"
//   departureTime: { type: String },               // e.g. "08:10"
// }, { _id: false });

// const routeSchema = new mongoose.Schema({
//   name: { type: String, required: true },        // e.g. "Surat - Mumbai Express"
//   stops: [stopSchema],                           // ordered list of all stops
//   totalDistance: { type: Number, required: true },
// }, { timestamps: true });

// module.exports = mongoose.model("BusRoute", routeSchema);






// {
//   "name": "Surat - Mumbai Express",
//   "totalDistance": 280,
//   "stops": [
//     { "name": "Surat",   "order": 0, "fareFromOrigin": 0,   "departureTime": "07:00" },
//     { "name": "Vapi",    "order": 1, "fareFromOrigin": 150, "departureTime": "08:30" },
//     { "name": "Valsad",  "order": 2, "fareFromOrigin": 200, "departureTime": "09:00" },
//     { "name": "Navsari", "order": 3, "fareFromOrigin": 230, "departureTime": "09:30" },
//     { "name": "Mumbai",  "order": 4, "fareFromOrigin": 400, "departureTime": "12:00" }
//   ]
// }

// const mongoose = require("mongoose");

// const routeSchema = new mongoose.Schema({
//     from : {type : String, require: true},
//     to : {type : String, require: true},
//     distance : {type : String, require: true},
//     standDuration : {type : String, require: true},
//     stops : [{type: String}]
// },{timestamps : true});

// module.exports = mongoose.model("BusRoute",routeSchema);
