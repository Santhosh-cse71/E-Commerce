import { Product } from '../models/Product.js';
import { asyncHandler } from '../middleware/errorHandler.js';

export const getProducts = asyncHandler(async (req, res) => {
  const { search, category, minPrice, maxPrice, sort, limit = 20, page = 1 } = req.query;

  let filter = {};

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  if (category) {
    filter.category = category;
  }

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  let query = Product.find(filter);

  if (sort === 'price-low') query = query.sort({ price: 1 });
  else if (sort === 'price-high') query = query.sort({ price: -1 });
  else if (sort === 'newest') query = query.sort({ createdAt: -1 });
  else query = query.sort({ _id: -1 });

  const skip = (page - 1) * limit;
  const products = await query.skip(skip).limit(Number(limit));
  const total = await Product.countDocuments(filter);

  res.json({
    products,
    pagination: {
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
    }
  });
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json(product);
});

export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, image, category, stock, sku } = req.body;

  if (!name || !description || !price) {
    return res.status(400).json({ message: 'Please provide required fields' });
  }

  const product = new Product({
    name,
    description,
    price,
    image,
    category,
    stock,
    sku
  });

  await product.save();
  res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  let product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.json(product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json({ message: 'Product deleted successfully' });
});
