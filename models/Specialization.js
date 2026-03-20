const mongoose = require("mongoose");

const specializationSchema = new mongoose.Schema({
  code: String,
  name: String,
});

module.exports = mongoose.model("Specialization", specializationSchema);