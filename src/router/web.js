const express = require('express');
const router = express.Router();
const { getHomePage, getSamplePage, getCheckABC } = require('../controllers/homeController')

router.get('/', getHomePage);
router.get('/sample', getSamplePage);
router.get('/abc', getCheckABC);

module.exports = router;