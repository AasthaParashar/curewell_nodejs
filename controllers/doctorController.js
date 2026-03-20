const Doctor = require("../models/Doctor");
exports.addDoctor = async (req, res) => {
  const doc = new Doctor(req.body);
  await doc.save();
  res.json(doc);
};

exports.getDoctors = async (req, res) => {
  const docs = await Doctor.find();
  res.json(docs);
};

exports.deleteDoctor = async (req, res) => {
  await Doctor.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

exports.updateDoctor = async (req, res) => {
  const updated = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};