const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ message: 'Driver routes placeholder' });
});

module.exports = router;
