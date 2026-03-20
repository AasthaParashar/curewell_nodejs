const Spec = require("../models/Specialization");

exports.addSpec = async (req, res) => {
  const s = new Spec(req.body);
  await s.save();
  res.json(s);
};

exports.getSpec = async (req, res) => {
  const s = await Spec.find();
  res.json(s);
};