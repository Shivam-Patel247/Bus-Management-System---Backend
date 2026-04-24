const express = require("express");
const { createRoute, getRoutes, updateRoutedata, deleteRoute } = require("../controller/routeContoller");
const router = express.Router();

router.post("/add", createRoute);
router.get("/get", getRoutes);
router.put("/update/:id", updateRoutedata);
router.delete("/delete/:id", deleteRoute);


module.exports = router;
