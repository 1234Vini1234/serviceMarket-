const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');


router.get('/products', productController.listProducts);
router.get('/products/:id', productController.getProduct);
module.exports = router;