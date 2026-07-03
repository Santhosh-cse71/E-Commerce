import { Link } from 'react-router-dom';
import { Truck, Shield, RotateCcw, Zap } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { productService } from '../services/api';
import { ProductGrid } from '../components/product/ProductGrid';
import { Loader_Component } from '../components/common/StateComponents';

export function HomePage() {
  const { data: products, loading } = useFetch(
    () => productService.getAll({ limit: 8 }),
    []
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg mb-12 p-12 md:p-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to EStore
          </h1>
          <p className="text-lg md:text-xl mb-6 opacity-90">
            Discover premium products at unbeatable prices with fast shipping and exceptional customer service.
          </p>
          <Link to="/products" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition inline-block">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <Truck className="mx-auto mb-3 text-blue-600" size={32} />
          <h3 className="font-bold mb-2">Fast Shipping</h3>
          <p className="text-sm text-gray-600">Delivery in 2-5 business days</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <Shield className="mx-auto mb-3 text-blue-600" size={32} />
          <h3 className="font-bold mb-2">Secure Payment</h3>
          <p className="text-sm text-gray-600">100% protected transactions</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <RotateCcw className="mx-auto mb-3 text-blue-600" size={32} />
          <h3 className="font-bold mb-2">Easy Returns</h3>
          <p className="text-sm text-gray-600">30-day return guarantee</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <Zap className="mx-auto mb-3 text-blue-600" size={32} />
          <h3 className="font-bold mb-2">Support 24/7</h3>
          <p className="text-sm text-gray-600">Always here to help</p>
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <Link
            to="/products"
            className="text-blue-600 hover:text-blue-800 font-semibold"
          >
            View All →
          </Link>
        </div>

        {loading ? (
          <Loader_Component />
        ) : (
          <ProductGrid
            products={products}
            onProductClick={(id) => window.location.href = `/products/${id}`}
          />
        )}
      </section>
    </div>
  );
}
