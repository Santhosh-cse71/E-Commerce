import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { CartItem } from '../components/cart/CartItem';
import { EmptyState } from '../components/common/StateComponents';
import { ShoppingCart } from 'lucide-react';
import { formatPrice } from '../utils/helpers';

export function CartPage() {
  const { items, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          description="Add some products to get started!"
          action={
            <Link to="/products" className="btn-primary inline-block">
              Continue Shopping
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        {/* Cart Summary */}
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6 pb-6 border-b">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold">FREE</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span className="font-semibold">{formatPrice(total * 0.1)}</span>
              </div>
            </div>

            <div className="flex justify-between mb-6">
              <span className="text-xl font-bold">Total</span>
              <span className="text-2xl font-bold text-blue-600">
                {formatPrice(total * 1.1)}
              </span>
            </div>

            <Link to="/checkout" className="w-full btn-primary block text-center">
              Proceed to Checkout
            </Link>

            <button
              onClick={clearCart}
              className="w-full mt-3 btn-secondary"
            >
              Clear Cart
            </button>

            <Link
              to="/products"
              className="w-full mt-3 text-center text-blue-600 hover:text-blue-800"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
