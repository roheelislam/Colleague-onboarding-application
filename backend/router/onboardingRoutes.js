const express = require("express");
const { saveData, fetchData } = require("../controllers/onboardingController");

const router = express.Router();

router.post("/save", saveData);

router.post("/fetch", fetchData);

module.exports = router;
