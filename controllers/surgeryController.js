const Surgery = require("../models/Surgery");
exports.addSurgery = async (req, res) => {
  const s = new Surgery(req.body);
  await s.save();
  res.json(s);
};

exports.getSurgeries = async (req, res) => {
  const s = await Surgery.find().populate("doctorId");
  res.json(s);
};

exports.deleteSurgery = async (req, res) => {
  await Surgery.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

exports.updateSurgery = async (req, res) => {
  const updated = await Surgery.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};