const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

router.post('/data', apiController.ingestData);
router.get('/areas', apiController.getAreas);
router.get('/match-volunteers', apiController.matchVolunteers);
router.post('/simulate', apiController.simulateImpact);

module.exports = router;
