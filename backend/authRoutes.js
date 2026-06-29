const express = require('express');
const { signup, login } = require('./authController');
const { validateSignup, validateLogin } = require('./validate');

const router = express.Router();

router.post('/signup', validateSignup, signup);
router.post('/login', validateLogin, login);

module.exports = router;
