const express = require('express');
const { getDrivers } = require('../controllers/driver.controller');

const router = express.Router();
router.get('/', getDrivers);

module.exports = router;
