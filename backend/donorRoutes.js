const express = require('express');
const { registerDonor, searchDonors } = require('./donorController');
const { validateDonor } = require('./validate');

const router = express.Router();

router.post('/register', validateDonor, registerDonor);
router.get('/search', searchDonors);

module.exports = router;
