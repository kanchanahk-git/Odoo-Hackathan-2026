const express = require('express');
const { getFuelEntries } = require('../controllers/fuel.controller');

const router = express.Router();
router.get('/', getFuelEntries);

module.exports = router;
