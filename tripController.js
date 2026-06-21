const Trip = require("../models/Trip");

exports.createTrip = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const trip = new Trip({
      tripName: req.body.tripName,
      destination: req.body.destination,
      startDate: req.body.startDate,
      endDate: req.body.endDate,
      budget: req.body.budget,
      description: req.body.description,
    });

    const savedTrip = await trip.save();

    res.status(201).json(savedTrip);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getTrips = async (req, res) => {
  try {
    const trips = await Trip.find().sort({
      createdAt: -1,
    });

    res.json(trips);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    res.json(trip);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteTrip = async (req, res) => {
  try {
    await Trip.findByIdAndDelete(req.params.id);

    res.json({
      message: "Trip Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};