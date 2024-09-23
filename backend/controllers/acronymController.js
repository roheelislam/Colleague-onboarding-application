const Acronym = require("../models/acronymModel.js");

exports.createItem = async (req, res) => {
  try {
    const newItem = new Acronym({
      title: req.body.title,
      abbreviation: req.body.abbreviation,
      description: req.body.description,
    });

    const savedItem = await newItem.save();
    res.status(201).json({ status: true, item: savedItem });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};

exports.getItems = async (req, res) => {
  try {
    const items = await Acronym.find();
    res.status(200).json({ status: true, items });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

exports.getItemsByTitle = async (req, res) => {
  try {
    const title = req.body.title;

    const items = await Acronym.find({
      title: { $regex: new RegExp(`^${title}`), $options: "i" },
    });

    res.status(200).json({ status: true, items });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

exports.updateItem = async (req, res) => {
  try {
    const updatedItem = await Acronym.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        abbreviation: req.body.abbreviation,
        description: req.body.description,
      },
      { new: true } // to return the updated document
    );

    if (!updatedItem) {
      return res.status(404).json({ status: true, message: "Item not found" });
    }

    res.status(200).json({ status: true, updatedItem });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const deletedItem = await Acronym.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({ status: false, message: "Item not found" });
    }

    res
      .status(200)
      .json({ status: true, message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};
