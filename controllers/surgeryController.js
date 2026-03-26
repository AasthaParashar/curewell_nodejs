const Surgery = require("../models/Surgery");

exports.addSurgery = async (req, res) => {
  try {
    const surgery = new Surgery(req.body);
    await surgery.save();
    res.status(201).json(surgery);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSurgeries = async (req, res) => {
  try {
    const surgeries = await Surgery.find().populate("doctorId");
    res.status(200).json(surgeries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteSurgery = async (req, res) => {
  try {
    await Surgery.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateSurgery = async (req, res) => {
  try {
    const updated = await Surgery.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};