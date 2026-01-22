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
function createProduct(req, res) {
    const newProduct = productService.createProduct(req.body);
    res.status(201).json(newProduct);
}
function updateProduct(req, res) {
    const updated = productService.updateProduct(parseInt(req.params.id), req.body);
    if (!updated) {
      return res.status(404).json({ error: "Produto atualizado com sucesso" });
    }
    res.json(updated);
}
function deleteProduct(req, res) {
  const deleted = productService.deleteProduct(parseInt(req.params.id));
  if (!deleted) {
    return res.status(404).json({ error: "Produto não encontrado" });
  }
  res.json({ message: "Produto removido com sucesso" });
}
module.exports = {
    listProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct

};