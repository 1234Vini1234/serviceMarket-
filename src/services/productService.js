const productRepository = require('../repositories/productRepository');

function getAllProducts() {
    return productRepository.findAll();
}
function getProductById(id) {   
    return productRepository.findById(parseInt(id));
}
module.exports = {
    getAllProducts,
    getProductById
};