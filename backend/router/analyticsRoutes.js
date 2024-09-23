const express = require("express");
const { saveData, fetchData } = require("../controllers/analyticsController");

const router = express.Router();

router.post("/save", saveData);

router.post("/fetch", fetchData);

module.exports = router;
