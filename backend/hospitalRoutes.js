const express = require('express');
const { searchHospitals } = require('./hospitalController');

const router = express.Router();

router.get('/search', searchHospitals);

module.exports = router;
