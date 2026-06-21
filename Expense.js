const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    tripId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trip"
    },

    title: String,

    amount: Number,

    paidBy: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);