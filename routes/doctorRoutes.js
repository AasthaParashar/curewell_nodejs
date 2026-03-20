const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/doctorController");

router.post("/", ctrl.addDoctor);
router.get("/", ctrl.getDoctors);
router.delete("/:id", ctrl.deleteDoctor);
router.put("/:id", ctrl.updateDoctor);

module.exports = router;