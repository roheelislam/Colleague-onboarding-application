const mongoose = require("mongoose");

const AcronymSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      require: true,
    },
    abbreviation: {
      type: String,
      require: true,
    },
    description: {
      type: String,
      require: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("acronyms", AcronymSchema);
