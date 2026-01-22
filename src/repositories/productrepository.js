const products =[
    {id : 1, name: 'Laptop', price: 999.99}, 
    {id : 2, name: 'Smartphone', price: 499.99}, 
    {id : 3, name: 'Tablet', price: 299.99}
];
function findAll(){
    return products;
}
function findById(id){
    return products.find(product => product.id === id);
}
function create(product){
const newProduct = {id: products.length + 1, ...product};
products.push(newProduct);
return newProduct;
}
function update(id, data) {
  const product = products.find(p => p.id === id);
  if (!product) return null;
  Object.assign(product, data);
  return product;
}

function remove(id) {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;
   const deletedProduct = products.splice(index, 1);
    return deletedProduct;
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};


