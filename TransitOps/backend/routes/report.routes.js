const express = require('express');
const { getReports } = require('../controllers/report.controller');

const router = express.Router();
router.get('/', getReports);

module.exports = router;
