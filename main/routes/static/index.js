const express = require('express');
const router = express.Router();
const db = require('../../db');
const path = require('path');

router.get('/', (req, res) => {
  res.set('Content-Type', 'text/html');
  res.sendFile(path.join(__dirname, '../../public/HTML', 'index.html'));
});

module.exports = router;