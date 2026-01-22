const express = require('express');
const cors = require('cors');
const productController = require('./src/controllers/productController');

const app = express();
const router = express.Router();

app.use(cors());
app.use(express.json());

router.get('/', productController.listProducts);
router.get('/:id', productController.getProduct);
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);


app.use('/api/products', router);

app.listen(4000, () => {
  console.log('Server is running on http://localhost:4000');
});
