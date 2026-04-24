const express = require("express");
const { createBus, getAllBuses, getBusesWithDriver, searchBuses, getBusById, deleteBus, updateBusdata, getBuses } = require("../controller/busController");
const router = express.Router();

router.post("/add", createBus);
router.get("/get", getAllBuses);
// router.get("/get-bus-driver", getBusesWithD      river);
router.post("/search", searchBuses);
router.get("/getbus/:id", getBusById);
router.delete("/delete/:id", deleteBus);
router.put("/update/:id", updateBusdata);
router.get("/get/buses",getBuses)


module.exports = router;
