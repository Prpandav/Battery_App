import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminProductService } from '../../services/adminService';
import { productService } from '../../services';
import type { Product } from '../../types';
import { ROUTES } from '../../constants';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Button } from '../../components/ui/Button';
import { PageSpinner } from '../../components/ui/Spinner';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { Badge } from '../../components/ui/Badge';
import { Plus, Edit2, Trash2, Search, Package } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { formatPrice } from '../../utils';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProducts = () => {
    setIsLoading(true);
    productService
      .getAll('all', searchTerm)
      .then((res) => setProducts(res.data))
      .catch((err) => setError(err.message || 'Failed to fetch products'))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleToggleStock = async (id: string) => {
    try {
      const updatedProduct = await adminProductService.toggleStock(id);
      setProducts((prev) =>
        prev.map((p) => (p._id === id ? { ...p, inStock: updatedProduct.inStock } : p))
      );
    } catch (err: any) {
      alert(err.message || 'Failed to toggle stock');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await adminProductService.delete(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err: any) {
      alert(err.message || 'Failed to delete product');
    }
  };

  return (
    <AdminLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-500 mt-1">Manage your product catalog</p>
        </div>
        <Link to={ROUTES.ADMIN_PRODUCT_NEW}>
          <Button className="flex items-center">
            <Plus size={18} className="mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      <div className="mb-6 max-w-md">
        <Input
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          icon={<Search size={18} />}
        />
      </div>

      {error && <ErrorMessage message={error} className="mb-4" />}

      {isLoading && products.length === 0 ? (
        <PageSpinner />
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Price</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      No products found.
                    </td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-10 h-10 rounded-md object-cover mr-4 bg-gray-100"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-md bg-gray-100 mr-4 flex items-center justify-center text-gray-400">
                              <Package size={20} />
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-gray-900">{product.name}</p>
                            <p className="text-gray-500 text-xs">{product.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="capitalize">{product.category}</span>
                      </td>
                      <td className="px-6 py-4">
                        {product.price ? formatPrice(product.price) : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleStock(product._id)}
                          className="focus:outline-none"
                        >
                          <Badge variant={product.inStock ? 'success' : 'danger'}>
                            {product.inStock ? 'In Stock' : 'Out of Stock'}
                          </Badge>
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Link
                            to={ROUTES.ADMIN_PRODUCT_EDIT.replace(':id', product._id)}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                          >
                            <Edit2 size={18} />
                          </Link>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
