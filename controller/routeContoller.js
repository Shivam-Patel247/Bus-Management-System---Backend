const BusRoute = require("../model/busRoute");

//  {============================================== createRoute  ============================================}

exports.createRoute = async (req, res) => {
  try {
    const routeData = new BusRoute(req.body);
    await routeData.save();

    res.status(201).json({
      msg: "Route Created successfully",
      data: routeData,
    });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

//  {============================================== getRoutes  ============================================}

exports.getRoutes = async (req, res) => {
  try {
    const routes = await BusRoute.find().sort({ createdAt: -1 });
    res.json(routes);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

//  {============================================== updateRoutedata  ============================================}

exports.updateRoutedata = async (req, res) => {
  try {
    const routeId = req.params.id;
    const upadatedata = await BusRoute.findByIdAndUpdate(routeId, req.body, {
      new: true,
    });
    res.status(200).json(upadatedata);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

//  {============================================== deleteRoute  ============================================}

exports.deleteRoute = async (req, res) => {
  try {
    const routeId  = req.params.id ;
    await BusRoute.findByIdAndDelete(routeId);
    res.status(200).json({ msg: "Route deleted" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};
