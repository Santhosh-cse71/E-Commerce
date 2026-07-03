import { Trash2, Plus, Minus } from 'lucide-react';
import { formatPrice } from '../../utils/helpers';
import { useCart } from '../../hooks/useCart';

export function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 bg-white p-4 rounded-lg border border-gray-200">
      {/* Product Image */}
      <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={item.image || '/placeholder.jpg'}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{item.description}</p>
        <p className="text-blue-600 font-bold">{formatPrice(item.price)}</p>
      </div>

      {/* Quantity Control */}
      <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="text-gray-600 hover:text-gray-900"
        >
          <Minus size={18} />
        </button>
        <span className="font-semibold px-3 min-w-max">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="text-gray-600 hover:text-gray-900"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Total */}
      <div className="text-right">
        <p className="text-sm text-gray-600 mb-2">Total</p>
        <p className="text-xl font-bold text-blue-600">
          {formatPrice(item.price * item.quantity)}
        </p>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => removeItem(item.id)}
        className="text-red-600 hover:text-red-800 self-start mt-1"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
}
