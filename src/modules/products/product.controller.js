const express = require('express');
const router = express.Router();
const { addProduct, priceUpdate,deleteProduct,getHighestStockProduct,getUnsoldProducts} = require('./product.service');

router.post('/add-product', addProduct);
router.patch('/update-price', priceUpdate);
router.delete('/delete-product', deleteProduct);
router.get('/highest-stock-product', getHighestStockProduct);
router.get('/unsold-products', getUnsoldProducts);


module.exports = router;