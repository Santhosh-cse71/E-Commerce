import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { productService } from '../services/api';
import { ProductGrid } from '../components/product/ProductGrid';
import { ProductControls } from '../components/product/ProductControls';
import { AddProductModal } from '../components/product/AddProductModal';
import { Loader_Component } from '../components/common/StateComponents';

export function ProductsPage() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    priceRange: '',
    sortBy: ''
  });

  const { data: apiProducts, loading } = useFetch(
    () => productService.getAll(),
    []
  );

  const [allProducts, setAllProducts] = useState(apiProducts || []);
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Merge API products with localStorage products
  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem('customProducts') || '[]');
    const merged = [...(apiProducts || []), ...storedProducts];
    setAllProducts(merged);
  }, [apiProducts]);

  useEffect(() => {
    if (!allProducts.length) return;

    let result = [...allProducts];

    // Search filter
    if (filters.search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Price filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      result = result.filter((p) => p.price >= min && p.price <= max);
    }

    // Sorting
    if (filters.sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    setFilteredProducts(result);
  }, [allProducts, filters]);

  const handleSearch = (search) => {
    setFilters((prev) => ({ ...prev, search }));
  };

  const handleFilter = (priceRange) => {
    setFilters((prev) => ({ ...prev, priceRange }));
  };

  const handleSort = (sortBy) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  };

  const handleAddProduct = (newProduct) => {
    const storedProducts = JSON.parse(localStorage.getItem('customProducts') || '[]');
    storedProducts.push(newProduct);
    localStorage.setItem('customProducts', JSON.stringify(storedProducts));
    
    setAllProducts(prev => [...prev, newProduct]);
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">All Products</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      <ProductControls
        onSearch={handleSearch}
        onFilter={handleFilter}
        onSort={handleSort}
      />

      {loading ? (
        <Loader_Component />
      ) : (
        <>
          <p className="text-gray-600 mb-6">
            Showing {filteredProducts?.length || 0} product(s)
          </p>
          <ProductGrid
            products={filteredProducts}
            onProductClick={(id) => navigate(`/products/${id}`)}
          />
        </>
      )}

      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddProduct}
      />
    </div>
  );
}
