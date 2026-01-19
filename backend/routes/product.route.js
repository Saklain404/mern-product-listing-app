import express from 'express';
import {
  createProduct,
  deleteProduct,
  editProduct,
  getProducts,
} from '../controller/product.controller.js';
const router = express.Router();

router.post('/', createProduct);
router.delete('/:id', deleteProduct);
router.put('/:id', editProduct);
router.get('/', getProducts);

export default router;
