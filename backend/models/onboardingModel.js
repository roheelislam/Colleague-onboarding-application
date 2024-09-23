const mongoose = require("mongoose");

const OnboardingSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      require: true,
    },
    progress: [],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("onboarding", OnboardingSchema);
