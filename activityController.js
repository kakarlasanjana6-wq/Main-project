const Activity = require("../models/Activity");

exports.addActivity = async (req, res) => {
  try {
    const activity = await Activity.create(req.body);

    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getActivities = async (req, res) => {
  try {
    const activities = await Activity.find();

    res.json(activities);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateActivity = async (req, res) => {
  try {
    const activity =
      await Activity.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(activity);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteActivity = async (req, res) => {
  try {
    await Activity.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Activity Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};