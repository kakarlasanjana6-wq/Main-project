const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  tripId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Trip"
  },

  activity: String,

  day: String
});

module.exports = mongoose.model("Activity", activitySchema);