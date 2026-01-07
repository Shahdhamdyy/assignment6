const express = require('express');
const router = express.Router();
const { addSale ,getTotalQuantitySold,getAllSalesWithProductNameAndDate} = require('./sales.service');

router.post('/add-sales', addSale);
router.get('/total-quantity-sold', getTotalQuantitySold);
router.get('/sales-with-product-name-and-date', getAllSalesWithProductNameAndDate);

module.exports = router;