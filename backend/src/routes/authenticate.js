// routes/authenticate.js
const express = require('express');
const router = express.Router();
const authenticateController = require('../controllers/authenticateController');

//register
router.post('/register', authenticateController.register);
//login 
router.post('/login', authenticateController.login);

module.exports = router;