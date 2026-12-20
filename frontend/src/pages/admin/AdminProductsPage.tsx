import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Edit2,
  ExternalLink,
  Images,
  Loader2,
  Package,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { adminProductService } from '../../services/adminService';
import { productService } from '../../services';
import type { Product } from '../../types';
import { COMPANY_INFO, PRODUCT_CATEGORIES, ROUTES } from '../../constants';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Badge } from '../../components/ui/Badge';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { PageSpinner } from '../../components/ui/Spinner';
import { formatPrice, getProductImages } from '../../utils';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [toast, setToast] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const requestSeqRef = useRef(0);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 350);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (!deleteTarget || isDeleting) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDeleteTarget(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [deleteTarget, isDeleting]);

  const fetchProducts = useCallback(async () => {
    const seq = ++requestSeqRef.current;
    setIsLoading(true);
    setError('');
    try {
      const res = await productService.getAll(categoryFilter, debouncedSearch);
      if (seq === requestSeqRef.current) {
        setProducts(res.data);
      }
    } catch (err) {
      if (seq === requestSeqRef.current) {
        setProducts([]);
        setError(err instanceof Error ? err.message : 'Failed to load products');
      }
    } finally {
      if (seq === requestSeqRef.current) {
        setIsLoading(false);
      }
    }
  }, [categoryFilter, debouncedSearch]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const getCategoryLabel = (value: string) =>
    PRODUCT_CATEGORIES.find((cat) => cat.value === value)?.label ?? value;

  const handleToggleStock = async (product: Product) => {
    if (togglingId) return;
    setTogglingId(product._id);
    setActionError('');
    try {
      const updated = await adminProductService.toggleStock(product._id);
      setProducts((prev) =>
        prev.map((p) => (p._id === product._id ? { ...p, inStock: updated.inStock } : p)),
      );
      showToast(
        `${product.name} marked ${updated.inStock ? 'In Stock' : 'Out of Stock'}.`,
      );
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to update stock status');
    } finally {
      setTogglingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setActionError('');
    try {
      await adminProductService.delete(deleteTarget._id);
      const deletedName = deleteTarget.name;
      setProducts((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      setDeleteTarget(null);
      showToast(`Deleted "${deletedName}".`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to delete product');
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setCategoryFilter('all');
  };

  const hasFilters = categoryFilter !== 'all' || searchInput.trim() !== '';

  return (
    <AdminLayout>
      <div className="space-y-5 sm:space-y-6 animate-fade-slide-up">
        {/* ── Header ───────────────────────────────────────────────────────── */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#006d34] mb-1">
              {COMPANY_INFO.shortName} • Catalog Manager
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
              Products
            </h1>
            <p className="text-xs sm:text-sm text-[#6c7b6c] mt-0.5">
              Manage live packs, prices, photos, and stock availability.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={fetchProducts}
              disabled={isLoading}
              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#dce5d9] text-xs sm:text-sm font-semibold text-[#151e16] hover:border-[#006d34] hover:text-[#006d34] active:scale-[0.98] transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>

            <Link
              to={ROUTES.ADMIN_PRODUCT_NEW}
              className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#006d34] text-white text-xs sm:text-sm font-semibold hover:bg-[#005a2b] active:scale-[0.98] transition-all shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Add Product
            </Link>
          </div>
        </header>

        {/* ── Search + Category Toolbar ────────────────────────────────────── */}
        <section className="bg-white rounded-2xl border border-[#dce5d9] p-3.5 sm:p-4 shadow-sm space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#6c7b6c] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                aria-label="Search products"
                placeholder="Search by product name, voltage, or slug..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full rounded-xl border border-[#dce5d9] bg-[#f9fdf7] pl-9 pr-10 py-2.5 sm:py-2 text-base sm:text-sm text-[#151e16] placeholder:text-[#6c7b6c] focus:outline-none focus:bg-white focus:border-[#006d34] focus:ring-2 focus:ring-[#006d34]/15 transition-all"
              />
              {searchInput && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearchInput('');
                    setDebouncedSearch('');
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[#6c7b6c] hover:text-[#151e16] hover:bg-[#e7f1e4]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <span className="self-start sm:self-auto px-3 py-2 rounded-lg bg-[#f3fcef] border border-[#dce5d9] text-xs font-mono font-semibold text-[#3c4a3d] shrink-0">
              {products.length} {products.length === 1 ? 'Product' : 'Products'}
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide sm:flex-wrap pt-2.5 border-t border-[#eef5ec]">
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = categoryFilter === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategoryFilter(cat.value)}
                  className={`px-3.5 py-1.5 min-h-[36px] rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-all active:scale-95 ${
                    active
                      ? 'bg-[#006d34] text-white border-[#006d34] shadow-sm'
                      : 'bg-[#f9fdf7] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34] hover:text-[#006d34]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Inline Toast & Error Feedback */}
        {toast && (
          <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#e6f7ec] border border-[#006d34]/30 text-xs sm:text-sm font-semibold text-[#006d34] animate-fade-slide-up">
            <span className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="truncate">{toast}</span>
            </span>
            <button
              type="button"
              onClick={() => setToast('')}
              aria-label="Dismiss notification"
              className="p-1 rounded-full hover:bg-[#006d34]/10 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {actionError && <ErrorMessage message={actionError} />}

        {error && (
          <div className="space-y-2.5">
            <ErrorMessage message={error} />
            <button
              type="button"
              onClick={fetchProducts}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#dce5d9] text-xs font-semibold text-[#006d34] hover:border-[#006d34] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Try Again
            </button>
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <PageSpinner message="Loading products..." />
        ) : !error && products.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#dce5d9] py-12 px-6 text-center shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#f3fcef] border border-[#dce5d9] flex items-center justify-center mx-auto mb-3 text-[#006d34]">
              <Package className="w-6 h-6" />
            </div>
            <p className="font-bold text-[#151e16] text-base">No products found</p>
            <p className="text-sm text-[#6c7b6c] mt-1">
              {hasFilters
                ? 'Try clearing your search or selecting another category.'
                : 'Add your first battery pack to publish it to the live store.'}
            </p>
            <div className="mt-5 flex flex-col sm:flex-row justify-center gap-2.5">
              {hasFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="min-h-[42px] px-4 py-2 rounded-lg border border-[#dce5d9] bg-white text-xs sm:text-sm font-semibold text-[#151e16] hover:bg-[#f3fcef]"
                >
                  Reset Filters
                </button>
              )}
              <Link
                to={ROUTES.ADMIN_PRODUCT_NEW}
                className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-[#006d34] text-white text-xs sm:text-sm font-semibold hover:bg-[#005a2b]"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </Link>
            </div>
          </div>
        ) : (
          !error && (
            <>
              {/* ── Mobile Card List (< md) ──────────────────────────────────── */}
              <div className="md:hidden space-y-3">
                {products.map((product) => {
                  const gallery = getProductImages(product);
                  const cover = gallery[0];
                  const isToggling = togglingId === product._id;

                  return (
                    <article
                      key={product._id}
                      className="bg-white rounded-2xl border border-[#dce5d9] p-4 shadow-sm space-y-3.5"
                    >
                      <div className="flex items-start gap-3">
                        <div className="relative w-16 h-16 rounded-xl bg-[#f3fcef] border border-[#dce5d9] flex items-center justify-center shrink-0 overflow-hidden">
                          {cover ? (
                            <img
                              src={cover}
                              alt={product.name}
                              loading="lazy"
                              className="w-full h-full object-contain p-1"
                            />
                          ) : (
                            <Package className="w-6 h-6 text-[#6c7b6c]" />
                          )}
                          {gallery.length > 1 && (
                            <span className="absolute bottom-1 right-1 inline-flex items-center gap-0.5 px-1 py-0.5 rounded bg-[#151e16]/80 text-white text-[9px] font-mono">
                              <Images className="w-2.5 h-2.5" />
                              {gallery.length}
                            </span>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h2 className="font-bold text-[#151e16] text-sm leading-snug">
                            {product.name}
                          </h2>
                          <p className="text-[11px] font-mono text-[#6c7b6c] truncate mt-0.5">
                            /{product.slug}
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 mt-2">
                            <Badge variant="outline">{getCategoryLabel(product.category)}</Badge>
                            {product.isWholesaleOnly && <Badge variant="blue">Wholesale</Badge>}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#eef5ec]">
                        <div>
                          <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">Price</p>
                          <p className="text-sm font-bold text-[#151e16]">
                            {product.price ? formatPrice(product.price) : 'Price on Request'}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleStock(product)}
                          disabled={isToggling}
                          className="min-h-[36px] inline-flex items-center gap-1.5 active:scale-95 transition-transform disabled:opacity-60"
                          title="Tap to toggle stock status"
                        >
                          {isToggling && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#006d34]" />}
                          <Badge variant={product.inStock ? 'green' : 'red'} dot>
                            {product.inStock ? 'In Stock' : 'Out of Stock'}
                          </Badge>
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-1">
                        <a
                          href={`/products/${product.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#dce5d9] bg-[#f9fdf7] text-xs font-semibold text-[#3c4a3d] hover:border-[#006d34] hover:text-[#006d34] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View
                        </a>
                        <Link
                          to={ROUTES.ADMIN_PRODUCT_EDIT.replace(':id', product._id)}
                          className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#e7f1e4] text-xs font-semibold text-[#006d34] hover:bg-[#dce5d9] transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#ffdad6] bg-[#ffdad6]/30 text-xs font-semibold text-[#93000a] hover:bg-[#ffdad6]/60 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* ── Desktop Table (md+) ─────────────────────────────────────── */}
              <div className="hidden md:block bg-white rounded-2xl border border-[#dce5d9] shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#f3fcef] text-[#3c4a3d] border-b border-[#dce5d9] text-[11px] font-mono uppercase tracking-wider">
                      <tr>
                        <th className="px-5 py-3.5 font-semibold">Product</th>
                        <th className="px-5 py-3.5 font-semibold">Category</th>
                        <th className="px-5 py-3.5 font-semibold">Price</th>
                        <th className="px-5 py-3.5 font-semibold">Stock Status</th>
                        <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eef5ec]">
                      {products.map((product) => {
                        const gallery = getProductImages(product);
                        const cover = gallery[0];
                        const isToggling = togglingId === product._id;

                        return (
                          <tr
                            key={product._id}
                            className="hover:bg-[#f9fdf7] transition-colors"
                          >
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-3.5">
                                <div className="relative w-12 h-12 rounded-xl bg-[#f3fcef] border border-[#dce5d9] flex items-center justify-center shrink-0 overflow-hidden">
                                  {cover ? (
                                    <img
                                      src={cover}
                                      alt={product.name}
                                      loading="lazy"
                                      className="w-full h-full object-contain p-1"
                                    />
                                  ) : (
                                    <Package className="w-5 h-5 text-[#6c7b6c]" />
                                  )}
                                  {gallery.length > 1 && (
                                    <span className="absolute bottom-0.5 right-0.5 inline-flex items-center gap-0.5 px-1 rounded bg-[#151e16]/80 text-white text-[9px] font-mono">
                                      {gallery.length}
                                    </span>
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <p className="font-semibold text-[#151e16] truncate">
                                    {product.name}
                                  </p>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <p className="text-xs font-mono text-[#6c7b6c] truncate">
                                      /{product.slug}
                                    </p>
                                    {product.isWholesaleOnly && (
                                      <Badge variant="blue">Wholesale</Badge>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-5 py-3.5">
                              <Badge variant="outline">{getCategoryLabel(product.category)}</Badge>
                            </td>
                            <td className="px-5 py-3.5 font-semibold text-[#151e16]">
                              {product.price ? formatPrice(product.price) : 'Price on Request'}
                            </td>
                            <td className="px-5 py-3.5">
                              <button
                                type="button"
                                onClick={() => handleToggleStock(product)}
                                disabled={isToggling}
                                className="inline-flex items-center gap-1.5 rounded-full focus:outline-none focus:ring-2 focus:ring-[#006d34]/30 active:scale-95 transition-all disabled:opacity-60"
                                title="Click to toggle stock status"
                              >
                                {isToggling && (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#006d34]" />
                                )}
                                <Badge variant={product.inStock ? 'green' : 'red'} dot>
                                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                                </Badge>
                              </button>
                            </td>
                            <td className="px-5 py-3.5">
                              <div className="flex justify-end gap-1.5">
                                <a
                                  href={`/products/${product.slug}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="View live page"
                                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#6c7b6c] hover:text-[#006d34] hover:bg-[#e7f1e4] transition-colors"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </a>
                                <Link
                                  to={ROUTES.ADMIN_PRODUCT_EDIT.replace(':id', product._id)}
                                  title="Edit product"
                                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#6c7b6c] hover:text-[#006d34] hover:bg-[#e7f1e4] transition-colors"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => setDeleteTarget(product)}
                                  title="Delete product"
                                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#6c7b6c] hover:text-[#93000a] hover:bg-[#ffdad6]/50 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )
        )}
      </div>

      {/* ── Accessible In-Page Delete Confirmation Modal ────────────────────── */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          onClick={() => {
            if (!isDeleting) setDeleteTarget(null);
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-[#dce5d9] p-5 sm:p-6 shadow-2xl animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#ffdad6]/70 text-[#ba1a1a] flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h2 id="delete-modal-title" className="text-lg font-bold text-[#151e16]">
                  Delete Product?
                </h2>
                <p className="text-xs sm:text-sm text-[#6c7b6c] mt-1 leading-relaxed">
                  Are you sure you want to delete{' '}
                  <strong className="text-[#151e16]">{deleteTarget.name}</strong>? This action
                  removes it from the live catalog immediately.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={isDeleting}
                className="min-h-[42px] px-4 py-2 rounded-lg border border-[#dce5d9] bg-white text-sm font-semibold text-[#151e16] hover:bg-[#f3fcef] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#ba1a1a] text-white text-sm font-semibold hover:bg-[#93000a] disabled:opacity-60"
              >
                {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
