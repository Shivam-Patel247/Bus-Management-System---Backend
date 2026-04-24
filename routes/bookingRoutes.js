const express = require("express");
const {
  createBooking,
  getbookingData,
  getBookinguser,
  cancleBooking,
} = require("../controller/bookingController");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/add", auth ,createBooking);

router.get("/getbookingData", getbookingData);
router.get("/get-user", getBookinguser);
router.patch("/cancel/:id", cancleBooking);

module.exports = router;