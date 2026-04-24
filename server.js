const express = require("express");
const cors = require("cors");
const connectDb = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const driverRoutes = require("./routes/driverRoutes");
const routeRoutes = require("./routes/routeRoutes");
const busRoutes = require("./routes/busRoutes");
const bookRoutes = require("./routes/bookingRoutes");
require("dotenv").config();

const port = 3000;
const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
   credentials: true
}));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
connectDb();

app.use("/api/users", userRoutes);
app.use("/api/driver", driverRoutes);
app.use("/api/route", routeRoutes);
app.use("/api/bus", busRoutes);
app.use("/api/booking", bookRoutes);

// console.log("KEY : ",process.env.JWT_SECRET)

app.listen(port, () => {
  console.log(`server running on ${port}`);
});
