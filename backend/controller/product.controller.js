import mongoose from 'mongoose';
import Product from '../models/products.model.js';

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({ message: 'success', data: products });
  } catch (error) {
    console.log('Error in Fetching Products ', error.message);

    res.status(500).json({ message: 'error in fetching products', data: null });
  }
};
export const createProduct = async (req, res) => {
  const product = req.body;
  if (!product?.name || !product?.price || !product?.image) {
    res.status(400).json({ message: 'name is required' });
  }
  const newProduct = Product(product);
  console.log(newProduct);

  try {
    await newProduct.save();
    res.status(200).json({ success: true, data: newProduct });
  } catch (error) {
    res
      .status(400)
      .json({ success: false, message: 'server error', data: null });
  }
};
export const editProduct = async (req, res) => {
  const { id } = req?.params;
  const product = req?.body;

  console.log({ id, product });
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({ success: 'false', message: 'Invalid Id' });
  }

  try {
    const updatedData = await Product.findByIdAndUpdate(id, product, {
      new: true,
    });
    res
      .status(200)
      .json({ message: 'Product updated successfully', data: updatedData });
  } catch (error) {
    console.log(error.message);
    res.status(404).json({ message: 'No product found' });
  }
};
export const deleteProduct = async (req, res) => {
  const { id } = req?.params;
  console.log({ id });

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({ success: 'false', message: 'Invalid Product Id' });
  }

  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: 'Server error' });
  }
};
