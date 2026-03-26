const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const doctorRoutes = require("./routes/doctorRoutes");
const surgeryRoutes = require("./routes/surgeryRoutes");

app.use("/api/doctors", doctorRoutes);
app.use("/api/surgery", surgeryRoutes);

app.get("/", (req, res) => {
  res.send("CureWell API Running");
});

mongoose
  .connect("mongodb://127.0.0.1:27017/curewell")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});