import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';

export function ProductCard({ product, onClick }) {
  const { addItem } = useCart();

  return (
    <div className="card cursor-pointer hover:scale-105 transition transform" onClick={onClick}>
      <div className="w-full h-48 bg-gray-200 rounded-lg overflow-hidden mb-4">
        <img
          src={product.image || '/placeholder.jpg'}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1">
          <Star className="text-yellow-400" size={16} fill="currentColor" />
          <span className="text-sm font-medium">{product.rating || 4.5}</span>
        </div>
        <span className="text-xl font-bold text-blue-600">
          {formatPrice(product.price)}
        </span>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          addItem(product);
        }}
        className="w-full btn-primary flex items-center justify-center gap-2"
      >
        <ShoppingCart size={18} />
        Add to Cart
      </button>
    </div>
  );
}
