const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/specializationController");

router.post("/", ctrl.addSpec);
router.get("/", ctrl.getSpec);

module.exports = router;