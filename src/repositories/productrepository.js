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
module.exports = {
    findAll,
    findById
};