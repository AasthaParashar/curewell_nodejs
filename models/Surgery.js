const mongoose = require("mongoose");

const surgerySchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
  },
  surgeryDate: String,
  startTime: String,
  endTime: String,
  surgeryCategory: String,
});

module.exports = mongoose.model("Surgery", surgerySchema);