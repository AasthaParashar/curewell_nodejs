const mongoose = require("mongoose");

const doctorSpecSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
  },
  specializationCode: String,
  specializationDate: String,
});

module.exports = mongoose.model("DoctorSpecialization", doctorSpecSchema);