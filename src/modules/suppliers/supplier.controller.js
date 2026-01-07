const express = require('express');
const { addSupplier, getNameStartingWithF } = require('./supplier.service');
const router = express.Router();

router.post('/add-supplier', addSupplier);
router.get('/suppliers-starting-with-f', getNameStartingWithF);

module.exports = router;