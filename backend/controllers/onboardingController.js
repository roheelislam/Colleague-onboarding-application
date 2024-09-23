const Onboarding = require("../models/onboardingModel");

module.exports.saveData = async (req, res) => {
  try {
    const { userId, progress } = req.body;

    // console.log(req.body);

    const onboarding = await Onboarding.findOneAndUpdate(
      { userId: userId },
      {
        $set: {
          userId: userId,
          progress,
        },
      },
      { upsert: true, new: true }
    );

    res.status(200).json({
      status: true,
      onboarding,
      message: "Onboarding created successfully",
    });
  } catch (err) {
    res.status(401).send({ status: false, error: err.message });
  }
};

module.exports.fetchData = async (req, res) => {
  try {
    const { userId } = req.body;

    // console.log(req.body);

    const onboarding = await Onboarding.findOne({ userId: userId });

    if (!onboarding) {
      return res
        .status(404)
        .json({ status: false, message: "Onboarding not found" });
    }

    res.status(200).json({
      status: true,
      progress: onboarding.progress,
      message: "Onboarding saved successfully",
    });
  } catch (err) {
    res.status(401).send({ status: false, error: err.message });
  }
};
