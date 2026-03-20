const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/surgeryController");

router.post("/", ctrl.addSurgery);
router.get("/", ctrl.getSurgeries);
router.delete("/:id", ctrl.deleteSurgery);
router.put("/:id", ctrl.updateSurgery);

module.exports = router;