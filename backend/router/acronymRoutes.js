const express = require("express");
const router = express.Router();
const acronymController = require("../controllers/acronymController.js");

// Create a new item
router.post("/", acronymController.createItem);

// Get all items
router.get("/", acronymController.getItems);

// Get a single item by ID
router.post("/get", acronymController.getItemsByTitle);

// Update an item
router.put("/:id", acronymController.updateItem);

// Delete an item
router.delete("/:id", acronymController.deleteItem);

module.exports = router;
