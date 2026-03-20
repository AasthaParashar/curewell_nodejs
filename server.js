const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
const doctorRoutes = require("./routes/doctorRoutes");
const surgeryRoutes = require("./routes/surgeryRoutes");
app.use("/api/doctors", doctorRoutes);
app.use("/api/surgeries", surgeryRoutes);


mongoose
  .connect("mongodb://127.0.0.1:27017/curewellDB")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));
app.get("/", (req, res) => {
  res.send("CureWell Backend Running 🚀");
});
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🔥`);
});