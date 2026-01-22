const productRepository = require('../repositories/productRepository');

function getAllProducts() {
    return productRepository.findAll();
}
function getProductById(id) {   
    return productRepository.findById(parseInt(id));

}
 function createProduct(product) {
    return productRepository.create(product);
 }
function updateProduct(id, data) {
    return productRepository.update(id, data);
}
function deleteProduct(id) {
    return productRepository.remove(id);
}   

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};