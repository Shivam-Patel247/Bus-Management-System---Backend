const Driver = require("../model/driver");

//  {============================================== createDriver  ============================================}

exports.createDriver = async (req, res) => {
  try {
    const driverData = Driver(req.body);
    console.log(" driverData :", driverData);

    await driverData.save();
    res.status(201).json({
      msg: "Driver Created successfully",
      data: driverData,
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

//  {============================================== getAllDrivers  ============================================}

exports.getAllDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find().sort({ createdAt: -1 });
    res.json(drivers);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

//  {============================================== updateDriverdata  ============================================}

exports.updateDriverdata = async (req, res) => {
  try {
    const driverId = req.params.id;
    const upadatedata = await Driver.findByIdAndUpdate(driverId, req.body, {
      new: true,
    });
    res.status(200).json(upadatedata);
    
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

//  {============================================== deleteDriver  ============================================}

exports.deleteDriver = async (req, res) => {
  try {
    const driverId = req.params.id;
    await Driver.findByIdAndDelete(driverId);
    res.status(200).json({ msg: "Driver deleted" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};
