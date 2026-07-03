import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { productService } from '../services/api';
import { useCart } from '../hooks/useCart';
import { Star, Minus, Plus, ShoppingCart } from 'lucide-react';
import { formatPrice } from '../utils/helpers';
import { Loader_Component, ErrorMessage } from '../components/common/StateComponents';

export function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const { data: product, loading, error } = useFetch(
    () => productService.getById(id),
    [id]
  );

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <ErrorMessage message={error} />
        <button
          onClick={() => navigate('/products')}
          className="mt-4 btn-primary"
        >
          Back to Products
        </button>
      </div>
    );
  }

  if (loading || !product) {
    return <Loader_Component />;
  }

  return (
    <div>
      <button
        onClick={() => navigate('/products')}
        className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
      >
        ← Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 rounded-lg">
        {/* Product Image */}
        <div>
          <div className="w-full aspect-square bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={product.image || '/placeholder.jpg'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={i < (product.rating || 4) ? 'text-yellow-400' : 'text-gray-300'}
                  fill="currentColor"
                />
              ))}
            </div>
            <span className="text-gray-600">({product.reviews || 0} reviews)</span>
          </div>

          {/* Price */}
          <p className="text-4xl font-bold text-blue-600 mb-2">
            {formatPrice(product.price)}
          </p>

          {/* Stock Status */}
          <p className={`mb-4 font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>

          {/* Description */}
          <p className="text-gray-700 mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Category & Details */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6 space-y-2">
            <p><strong>Category:</strong> {product.category || 'Uncategorized'}</p>
            <p><strong>SKU:</strong> {product.sku || product.id}</p>
            <p><strong>Availability:</strong> {product.stock > 0 ? 'In Stock' : 'Out of Stock'}</p>
          </div>

          {/* Quantity Control */}
          <div className="flex items-center gap-4 mb-6">
            <span className="font-semibold">Quantity:</span>
            <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-gray-600 hover:text-gray-900"
              >
                <Minus size={20} />
              </button>
              <span className="font-semibold px-4">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="text-gray-600 hover:text-gray-900"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-white text-lg ${
              product.stock === 0
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 transition'
            }`}
          >
            <ShoppingCart size={24} />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>

          {addedToCart && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
              ✓ Added to cart successfully!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
