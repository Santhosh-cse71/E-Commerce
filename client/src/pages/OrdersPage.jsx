import { useFetch } from '../hooks/useFetch';
import { orderService } from '../services/api';
import { formatPrice, formatDate } from '../utils/helpers';
import { Loader_Component, EmptyState } from '../components/common/StateComponents';
import { Package } from 'lucide-react';

export function OrdersPage() {
  const { data: orders, loading } = useFetch(() => orderService.getMyOrders(), []);

  if (loading) {
    return <Loader_Component />;
  }

  if (!orders || orders.length === 0) {
    return (
      <EmptyState
        icon={Package}
        title="No orders yet"
        description="Start shopping to place your first order!"
      />
    );
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-gray-600 text-sm">Order ID</p>
                <p className="font-semibold">{order.id.slice(0, 8)}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Order Date</p>
                <p className="font-semibold">{formatDate(order.createdAt)}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total Amount</p>
                <p className="font-semibold text-blue-600">{formatPrice(order.total)}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Status</p>
                <span className={`font-semibold px-3 py-1 rounded-full text-sm ${
                  order.status === 'completed'
                    ? 'bg-green-100 text-green-800'
                    : order.status === 'pending'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {order.status}
                </span>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="font-semibold mb-3">Items ({order.items?.length || 0})</p>
              <ul className="space-y-2">
                {order.items?.map((item, idx) => (
                  <li key={idx} className="text-gray-700 flex justify-between">
                    <span>{item.name} x {item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
