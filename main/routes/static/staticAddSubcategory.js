const express = require('express');
const router = express.Router();
const db = require('../../db');
const path = require('path');
const { authenticateToken, authorizeRoles } = require('../../middleware/auth_static');

router.get('/', authenticateToken ,async (req, res)=>{
  res.sendFile(path.join(__dirname, '../../private/HTML', 'create_subcategory.html'));
});

module.exports = router;