import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Images,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { PageSpinner } from '../components/ui/Spinner';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { PRODUCT_CATEGORIES, ROUTES } from '../constants';
import type { FilterState, ProductCategory, Product } from '../types';
import { getWhatsAppLink, formatPrice, getProductImages } from '../utils';

// ─── Mock Seed Data (used when API is unavailable) ────────────────────────────
const MOCK_PRODUCTS: Product[] = [
  {
    _id: '1',
    name: '12V 12Ah Sprayer Battery',
    slug: '12v-12ah-sprayer',
    tagline: 'LiFePO4 • 2000+ Cycles',
    description:
      'High-durability lithium-ion cells engineered for continuous discharge in agricultural sprayer pumps. Features advanced BMS protection.',
    category: 'sprayer' as ProductCategory,
    price: 3500,
    inStock: true,
    isWholesaleOnly: false,
    specs: {
      chemistry: 'LiFePO4',
      nominalVoltage: '12.8V',
      capacity: '12Ah',
      energy: '153.6Wh',
      cycleLife: '>2000 Cycles',
      weight: '1.5kg',
      dimensions: '151 x 98 x 101 mm',
    },
    bmsFeatures: [],
    applications: ['Agricultural Sprayers'],
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: '2',
    name: '48V 20Ah e-Bike Pack',
    slug: '48v-20ah-ebike',
    tagline: 'LiFePO4 • 2000+ Cycles',
    description:
      'High-capacity pack designed for extended range electric bicycles. Aluminum casing for superior thermal management.',
    category: 'ebike' as ProductCategory,
    price: 18500,
    inStock: true,
    isWholesaleOnly: false,
    specs: {
      chemistry: 'LiFePO4',
      nominalVoltage: '48V',
      capacity: '20Ah',
      energy: '960Wh',
      cycleLife: '>2000 Cycles',
      weight: '5.8kg',
      dimensions: '350 x 120 x 80 mm',
    },
    bmsFeatures: [],
    applications: ['Electric Bikes'],
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: '3',
    name: '24V 100Ah Deep Cycle',
    slug: '24v-100ah-deep-cycle',
    tagline: 'LiFePO4 • 3000+ Cycles',
    description:
      'Heavy-duty energy storage for off-grid solar and inverter applications. Scalable architecture with integrated communication ports.',
    category: 'inverter' as ProductCategory,
    inStock: true,
    isWholesaleOnly: true,
    specs: {
      chemistry: 'LiFePO4',
      nominalVoltage: '24V',
      capacity: '100Ah',
      energy: '2400Wh',
      cycleLife: '>3000 Cycles',
      weight: '22kg',
      dimensions: '520 x 240 x 218 mm',
    },
    bmsFeatures: [],
    applications: ['Inverter Systems', 'Solar Storage'],
    createdAt: '',
    updatedAt: '',
  },
];

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const filters: FilterState = {
    category: (searchParams.get('category') as ProductCategory) || 'all',
    search: debouncedSearch,
  };

  const { products: apiProducts, isLoading, error } = useProducts(filters);
  const products = error ? MOCK_PRODUCTS : apiProducts;

  const filtered = useMemo(() => {
    let list = products;

    if (error) {
      if (filters.category !== 'all') {
        list = list.filter((p) => p.category === filters.category);
      }
      if (filters.search) {
        const q = filters.search.toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
      }
    }

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    return list;
  }, [products, filters.category, filters.search, sortOrder, error]);

  const handleCategoryChange = (cat: string) => {
    setSearchParams(cat !== 'all' ? { category: cat } : {});
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setSortOrder('featured');
    setSearchParams({});
  };

  const handleWholesaleListRequest = () => {
    const msg = 'Hello! Could you please share the latest DEV Lithium Battery wholesale price list and product catalog?';
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  const hasActiveFilters = filters.category !== 'all' || searchInput.trim() !== '';

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-8">
      {/* Compact MNC Catalog Header */}
      <header className="mb-5 sm:mb-7">
        <p className="text-[11px] font-mono font-semibold tracking-widest text-[#006d34] uppercase mb-1.5">
          DEV Lithium • Product Catalog
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
              Precision LiFePO₄ Battery Solutions
            </h1>
            <p className="text-sm sm:text-[15px] text-[#6c7b6c] mt-1 max-w-2xl">
              Engineered with Grade-A cells and smart BMS protection for bikes, sprayers, solar, and backup power.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleWholesaleListRequest}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#bbcbba] text-xs sm:text-sm font-semibold text-[#151e16] hover:border-[#006d34] hover:text-[#006d34] hover:bg-[#f3fcef] transition-colors shadow-sm"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#25D366] shrink-0">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437.002 9.861-4.416 9.863-9.848.001-2.63-1.019-5.101-2.873-6.958C16.402 1.982 13.93 1.962 12.01 1.962c-5.435 0-9.859 4.418-9.863 9.852-.001 1.97.518 3.896 1.5 5.588L2.6 21.4l4.047-1.062zm10.743-6.732c-.302-.152-1.791-.883-2.068-.984-.278-.102-.48-.152-.68.152-.2.304-.775.984-.95 1.186-.176.203-.351.228-.653.076-1.554-.78-2.662-1.285-3.722-3.11-.28-.48.28-.447.801-1.488.088-.178.044-.33-.022-.482-.066-.152-.58-1.4-.795-1.92-.21-.508-.44-.438-.6-.446-.162-.008-.347-.01-.53-.01-.185 0-.486.07-.74.354-.254.283-.97.948-.97 2.31 0 1.361.99 2.68 1.1 2.83 1.11 1.49 2.502 2.62 4.462 3.41.468.19.833.303 1.119.395.47.15.897.129 1.235.078.376-.057 1.79-.733 2.043-1.44.253-.708.253-1.317.177-1.44-.076-.123-.278-.2-.58-.352z" />
              </svg>
              Wholesale Price List
            </button>

            <Link
              to={ROUTES.CUSTOM_BUILD}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#006d34] text-white text-xs sm:text-sm font-semibold hover:bg-[#005a2b] transition-colors shadow-sm"
            >
              Custom Pack
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Responsive Search, Sort & Category Toolbar */}
      <section className="bg-white rounded-2xl border border-[#dce5d9] p-3 sm:p-4 mb-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6c7b6c] pointer-events-none" />
            <input
              type="text"
              aria-label="Search battery products"
              placeholder="Search by model, voltage, Ah, or application..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-[#dce5d9] bg-[#f9fdf7] text-sm text-[#151e16] placeholder:text-[#6c7b6c] focus:outline-none focus:bg-white focus:border-[#006d34] focus:ring-2 focus:ring-[#006d34]/15 transition-all"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setDebouncedSearch('');
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-[#6c7b6c] hover:text-[#151e16] hover:bg-[#e7f1e4]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Count + Sort */}
          <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
            <span className="text-xs font-mono text-[#6c7b6c] px-2.5 py-1.5 rounded-lg bg-[#f3fcef] border border-[#dce5d9]">
              {filtered.length} {filtered.length === 1 ? 'Pack' : 'Packs'}
            </span>

            <select
              aria-label="Sort products"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="px-3 py-2 rounded-xl border border-[#dce5d9] bg-white text-xs sm:text-sm font-medium text-[#151e16] focus:outline-none focus:border-[#006d34]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Pills — single-line horizontal swipe on mobile, wrapped on desktop */}
        <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pt-3 mt-3 border-t border-[#eef5ec] pb-0.5 sm:pb-0">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => handleCategoryChange(cat.value)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border whitespace-nowrap shrink-0 transition-all duration-150 ${
                filters.category === cat.value
                  ? 'bg-[#006d34] text-white border-[#006d34] shadow-sm'
                  : 'bg-[#f9fdf7] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34] hover:text-[#006d34]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Loading & API Status */}
      {isLoading && <PageSpinner message="Loading products..." />}
      {error && !isLoading && (
        <div className="mb-5 px-3.5 py-2.5 rounded-xl bg-[#ffdad6] text-[#93000a] text-xs sm:text-sm">
          API unavailable — showing demo products.
        </div>
      )}

      {/* Empty State */}
      {!isLoading && filtered.length === 0 && (
        <div className="bg-white rounded-2xl border border-[#dce5d9] text-center py-14 px-6">
          <div className="w-12 h-12 rounded-2xl bg-[#f3fcef] border border-[#dce5d9] flex items-center justify-center mx-auto mb-3 text-[#006d34]">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <p className="font-semibold text-[#151e16] text-base">No matching battery packs found</p>
          <p className="text-sm text-[#6c7b6c] mt-1">
            Try another category, adjust your search terms, or request a custom pack.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#006d34] text-white text-xs sm:text-sm font-semibold hover:bg-[#005a2b] transition-colors"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      {/* Responsive MNC Product Grid */}
      {!isLoading && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filtered.map((product) => {
            const gallery = getProductImages(product);
            const coverImage = gallery[0];
            const categoryLabel =
              PRODUCT_CATEGORIES.find((cat) => cat.value === product.category)?.label || product.category;

            return (
              <Link
                to={`/products/${product.slug}`}
                key={product._id}
                className="group block h-full"
              >
                <Card hover className="h-full flex flex-col">
                  {/* Studio Media Box */}
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-white via-[#f9fdf7] to-[#eef7eb] border-b border-[#eef5ec] flex items-center justify-center overflow-hidden">
                    {coverImage ? (
                      <img
                        src={coverImage}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-contain p-4 group-hover:scale-[1.04] transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center px-4">
                        <div className="w-12 h-12 rounded-xl bg-[#e7f1e4] border border-[#dce5d9] flex items-center justify-center mb-2">
                          <BatteryCharging className="w-6 h-6 text-[#006d34]" />
                        </div>
                        <span className="text-xs font-mono font-medium text-[#6c7b6c]">
                          {product.specs.nominalVoltage} • {product.specs.capacity}
                        </span>
                      </div>
                    )}

                    {/* Top-left Category Chip */}
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-sm border border-[#dce5d9] text-[10px] font-mono font-semibold uppercase tracking-wider text-[#3c4a3d]">
                      {categoryLabel}
                    </span>

                    {/* Top-right Real Stock Status */}
                    <div className="absolute top-3 right-3">
                      {product.inStock ? (
                        <Badge variant="green" dot>In Stock</Badge>
                      ) : (
                        <Badge variant="red" dot>Out of Stock</Badge>
                      )}
                    </div>

                    {/* Bottom-right Multi-Photo Indicator */}
                    {gallery.length > 1 && (
                      <span className="absolute bottom-2.5 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#151e16]/75 text-white text-[10px] font-mono backdrop-blur-sm">
                        <Images className="w-3 h-3" />
                        {gallery.length} photos
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-bold text-[#151e16] text-base sm:text-[17px] leading-snug group-hover:text-[#006d34] transition-colors line-clamp-1">
                        {product.name}
                      </h2>
                      {product.isWholesaleOnly && (
                        <Badge variant="blue" className="shrink-0">Wholesale</Badge>
                      )}
                    </div>

                    <p className="text-xs font-mono text-[#6c7b6c] mt-0.5 line-clamp-1">
                      {product.tagline}
                    </p>

                    {/* 3-Cell Key Spec Strip */}
                    <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-[#f3fcef] border border-[#dce5d9] p-2">
                      <div className="min-w-0">
                        <p className="text-[9px] font-mono uppercase tracking-wider text-[#6c7b6c]">
                          Voltage
                        </p>
                        <p className="text-xs font-bold text-[#151e16] truncate">
                          {product.specs.nominalVoltage || '—'}
                        </p>
                      </div>
                      <div className="min-w-0 border-l border-[#dce5d9] pl-2">
                        <p className="text-[9px] font-mono uppercase tracking-wider text-[#6c7b6c]">
                          Capacity
                        </p>
                        <p className="text-xs font-bold text-[#151e16] truncate">
                          {product.specs.capacity || '—'}
                        </p>
                      </div>
                      <div className="min-w-0 border-l border-[#dce5d9] pl-2">
                        <p className="text-[9px] font-mono uppercase tracking-wider text-[#6c7b6c]">
                          Cycles
                        </p>
                        <p className="text-xs font-bold text-[#151e16] truncate">
                          {product.specs.cycleLife || product.specs.chemistry || '—'}
                        </p>
                      </div>
                    </div>

                    {/* Concise Description */}
                    <p className="mt-3 mb-4 text-xs sm:text-sm text-[#3c4a3d] leading-relaxed line-clamp-2">
                      {product.description}
                    </p>

                    {/* Card Footer: Price + Actions */}
                    <div className="mt-auto pt-3.5 border-t border-[#eef5ec] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        {product.price ? (
                          <div>
                            <span className="text-lg sm:text-xl font-bold text-[#006d34] leading-none">
                              {formatPrice(product.price)}
                            </span>
                            <span className="block text-[10px] text-[#6c7b6c] mt-0.5 font-medium">
                              GST Invoice Ready
                            </span>
                          </div>
                        ) : (
                          <div>
                            <span className="text-sm font-bold text-[#151e16] block">
                              Price on Request
                            </span>
                            <span className="block text-[10px] text-[#6c7b6c] font-medium">
                              Factory Quote
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const priceText = product.price
                              ? formatPrice(product.price)
                              : 'price on request';
                            const msg = `Hello! I am interested in the *${product.name}* (${priceText}). Could you please confirm availability and delivery time?`;
                            window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#f3fcef] border border-[#006d34]/30 text-xs font-semibold text-[#006d34] hover:bg-[#006d34] hover:text-white transition-colors"
                          aria-label={`Ask about ${product.name} on WhatsApp`}
                        >
                          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0">
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437.002 9.861-4.416 9.863-9.848.001-2.63-1.019-5.101-2.873-6.958C16.402 1.982 13.93 1.962 12.01 1.962c-5.435 0-9.859 4.418-9.863 9.852-.001 1.97.518 3.896 1.5 5.588L2.6 21.4l4.047-1.062zm10.743-6.732c-.302-.152-1.791-.883-2.068-.984-.278-.102-.48-.152-.68.152-.2.304-.775.984-.95 1.186-.176.203-.351.228-.653.076-1.554-.78-2.662-1.285-3.722-3.11-.28-.48.28-.447.801-1.488.088-.178.044-.33-.022-.482-.066-.152-.58-1.4-.795-1.92-.21-.508-.44-.438-.6-.446-.162-.008-.347-.01-.53-.01-.185 0-.486.07-.74.354-.254.283-.97.948-.97 2.31 0 1.361.99 2.68 1.1 2.83 1.11 1.49 2.502 2.62 4.462 3.41.468.19.833.303 1.119.395.47.15.897.129 1.235.078.376-.057 1.79-.733 2.043-1.44.253-.708.253-1.317.177-1.44-.076-.123-.278-.2-.58-.352z" />
                          </svg>
                          Quote
                        </button>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#006d34]">
                          Specs
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}

      {/* Compact Custom Build & Bulk OEM Banner */}
      <section className="mt-8 sm:mt-10 rounded-2xl bg-[#151e16] text-white p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#00d26a] mb-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Custom Engineering &amp; OEM Supply
          </div>
          <h2 className="text-lg sm:text-xl font-bold">
            Need a custom voltage, box size, or bulk dealer pricing?
          </h2>
          <p className="text-xs sm:text-sm text-[#bbcbba] mt-1 max-w-2xl">
            Manufactured in Surat, Gujarat with custom LiFePO₄ cell configurations and smart BMS ratings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to={ROUTES.CUSTOM_BUILD}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#00d26a] text-[#151e16] text-xs sm:text-sm font-bold hover:bg-[#2fe378] transition-colors"
          >
            Configure Custom Pack
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to={ROUTES.PARTNER}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/25 text-white text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Dealer Inquiry
          </Link>
        </div>
      </section>
    </div>
  );
}
