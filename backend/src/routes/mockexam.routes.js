const express = require('express');
const router = express.Router();
const mockexamController = require('../controllers/mockexam.controller');

router.post('/generate', mockexamController.generateMockExam);

module.exports = router;
