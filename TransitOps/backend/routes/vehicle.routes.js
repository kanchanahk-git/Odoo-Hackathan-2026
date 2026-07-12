const express = require('express');
const { getVehicles } = require('../controllers/vehicle.controller');

const router = express.Router();
router.get('/', getVehicles);

module.exports = router;
