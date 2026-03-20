const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: String,
  degree: String,
  college: String,
  experience: Number,
});

module.exports = mongoose.model("Doctor", doctorSchema);