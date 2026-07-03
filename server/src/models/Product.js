import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    image: {
      type: String,
      default: null
    },
    category: {
      type: String,
      default: 'Uncategorized'
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    reviews: {
      type: Number,
      default: 0
    },
    sku: {
      type: String,
      unique: true,
      sparse: true
    }
  },
  { timestamps: true }
);

export const Product = mongoose.model('Product', productSchema);
