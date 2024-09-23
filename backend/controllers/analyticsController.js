const Analytics = require("../models/analyticsModel");

module.exports.saveData = async (req, res) => {
  try {
    const { userId, attendance, profile } = req.body;

    const analytics = await Analytics.findOneAndUpdate(
      { userId: userId },
      {
        $set: {
          userId: userId,
          attendance,
          profile,
        },
      },
      { upsert: true, new: true }
    );

    res.status(200).json({
      status: true,
      analytics,
      message: "Analytics created successfully",
    });
  } catch (err) {
    res.status(401).send({ status: false, error: err.message });
  }
};

module.exports.fetchData = async (req, res) => {
  try {
    const { userId } = req.body;

    const analytics = await Analytics.findOne({ userId: userId });

    if (!analytics) {
      return res
        .status(404)
        .json({ status: false, message: "Analytics not found" });
    }

    res.status(200).json({
      status: true,
      analytics: analytics,
      message: "Analytics saved successfully",
    });
  } catch (err) {
    res.status(401).send({ status: false, error: err.message });
  }
};
