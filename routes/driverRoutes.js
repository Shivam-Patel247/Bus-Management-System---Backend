const express = require("express");
const { createDriver, getAllDrivers, updateDriverdata, deleteDriver } = require("../controller/driverController");
const router = express.Router();

router.post("/add", createDriver);
router.get("/get", getAllDrivers);
router.put("/update/:id", updateDriverdata);
router.delete("/delete/:id", deleteDriver)

module.exports = router;
