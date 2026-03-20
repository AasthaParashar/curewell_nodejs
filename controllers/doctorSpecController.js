const DoctorSpec = require("../models/DoctorSpecialization");

exports.assignSpec = async (req, res) => {
  const ds = new DoctorSpec(req.body);
  await ds.save();
  res.json(ds);
};

exports.getMappings = async (req, res) => {
  const data = await DoctorSpec.find().populate("doctorId");
  res.json(data);
};