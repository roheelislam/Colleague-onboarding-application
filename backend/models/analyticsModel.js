const mongoose = require("mongoose");

const AnalyticsSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      require: true,
    },
    attendance: [],
    profile: [],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("analytics", AnalyticsSchema);
