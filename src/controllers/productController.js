const productService = require('../services/productService');

function listProducts(req, res) {
    const products = productService.getAllProducts();
    res.status(200).json(products);
}
function getProduct(req, res) {
 const product = productService.getProductById(req.params.id);
 if (!product) {
    return res.status(404).json({ message: 'Product not found' });
 }
 res.status(200).json(product);

}
module.exports = {
    listProducts,
    getProduct
};