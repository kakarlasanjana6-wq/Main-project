const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  tripId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Trip"
  },

  fileName: String,

  fileUrl: String
});

module.exports = mongoose.model("Document", documentSchema);