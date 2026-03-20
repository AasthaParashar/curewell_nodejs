const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/doctorSpecController");

router.post("/", ctrl.assignSpec);
router.get("/", ctrl.getMappings);

module.exports = router;