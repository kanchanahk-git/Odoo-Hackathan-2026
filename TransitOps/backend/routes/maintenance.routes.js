const express = require('express');
const { getMaintenance } = require('../controllers/maintenance.controller');

const router = express.Router();
router.get('/', getMaintenance);

module.exports = router;
