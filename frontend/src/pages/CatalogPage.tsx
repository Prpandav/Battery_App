import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowRight, Download } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { PageSpinner } from '../components/ui/Spinner';
import { Badge } from '../components/ui/Badge';
import { Card, CardBody } from '../components/ui/Card';
import { PRODUCT_CATEGORIES } from '../constants';
import type { FilterState, ProductCategory, Product } from '../types';

// ─── Mock Seed Data (used when API is unavailable) ────────────────────────────
const MOCK_PRODUCTS: Product[] = [
  {
    _id: '1',
    name: '12V 12Ah Sprayer Battery',
    slug: '12v-12ah-sprayer',
    tagline: 'LiFePO4 • 2000+ Cycles',
    description: 'High-durability lithium-ion cells engineered for continuous discharge in agricultural sprayer pumps. Features advanced BMS protection.',
    category: 'sprayer' as ProductCategory,
    inStock: true,
    isWholesaleOnly: false,
    specs: { chemistry: 'LiFePO4', nominalVoltage: '12.8V', capacity: '12Ah', energy: '153.6Wh', cycleLife: '>2000 Cycles', weight: '1.5kg', dimensions: '151 x 98 x 101 mm' },
    bmsFeatures: [],
    applications: ['Agricultural Sprayers'],
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: '2',
    name: '48V 20Ah e-Bike Pack',
    slug: '48v-20ah-ebike',
    tagline: 'NMC • 1500+ Cycles',
    description: 'High-capacity pack designed for extended range electric bicycles. Aluminum casing for superior thermal management.',
    category: 'ebike' as ProductCategory,
    inStock: true,
    isWholesaleOnly: false,
    specs: { chemistry: 'NMC', nominalVoltage: '48V', capacity: '20Ah', energy: '960Wh', cycleLife: '>1500 Cycles', weight: '5.8kg', dimensions: '350 x 120 x 80 mm' },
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
    description: 'Heavy-duty energy storage for off-grid solar and inverter applications. Scalable architecture with integrated communication ports.',
    category: 'inverter' as ProductCategory,
    inStock: true,
    isWholesaleOnly: true,
    specs: { chemistry: 'LiFePO4', nominalVoltage: '24V', capacity: '100Ah', energy: '2400Wh', cycleLife: '>3000 Cycles', weight: '22kg', dimensions: '520 x 240 x 218 mm' },
    bmsFeatures: [],
    applications: ['Inverter Systems', 'Solar Storage'],
    createdAt: '',
    updatedAt: '',
  },
];

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const filters: FilterState = {
    category: (searchParams.get('category') as ProductCategory) || 'all',
    search: debouncedSearch,
  };

  const { products: apiProducts, isLoading, error } = useProducts(filters);
  // Fallback to mock data when API is offline
  const products = error ? MOCK_PRODUCTS : apiProducts;

  const filtered = useMemo(() => {
    if (!error) return products; // API already handled the filtering

    let list = products;
    if (filters.category !== 'all') list = list.filter((p) => p.category === filters.category);
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    return list;
  }, [products, filters.category, filters.search, error]);

  const handleCategoryChange = (cat: string) => {
    setSearchParams(cat !== 'all' ? { category: cat } : {});
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-10">
      {/* Page Header */}
      <div className="mb-10">
        <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-2">
          Product Catalog
        </p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#151e16]">Precision Lithium Solutions</h1>
            <p className="text-[#6c7b6c] mt-2">Engineered for high-demand applications.</p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#bbcbba] text-sm font-medium text-[#3c4a3d] hover:bg-[#f3fcef] transition-colors"
          >
            <Download className="w-4 h-4" />
            Wholesale Price List (PDF)
          </a>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleCategoryChange(cat.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150 ${
                filters.category === cat.value
                  ? 'bg-[#006d34] text-white border-[#006d34]'
                  : 'bg-white text-[#3c4a3d] border-[#bbcbba] hover:border-[#006d34] hover:text-[#006d34]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6c7b6c]" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#bbcbba] text-sm focus:outline-none focus:border-[#006d34] focus:ring-2 focus:ring-[#006d34]/20"
          />
        </div>
      </div>

      {/* Results */}
      {isLoading && <PageSpinner message="Loading products..." />}
      {error && !isLoading && (
        <div className="mb-6 p-3 rounded-lg bg-[#ffdad6] text-[#93000a] text-sm">
          API unavailable — showing demo products.
        </div>
      )}

      {!isLoading && filtered.length === 0 && (
        <div className="text-center py-20 text-[#6c7b6c]">
          <SlidersHorizontal className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="font-medium">No products found</p>
          <p className="text-sm mt-1">Try adjusting your filters or search</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <Link to={`/products/${product.slug}`} key={product._id} className="group block">
            <Card hover>
              {/* Product Image */}
              <div className="h-44 bg-gradient-to-br from-[#e7f1e4] to-[#dce5d9] flex items-center justify-center overflow-hidden">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <span className="text-5xl">🔋</span>
                )}
              </div>
              <CardBody>
                <div className="flex items-center gap-2 mb-2">
                  {product.isWholesaleOnly ? (
                    <Badge variant="blue">Wholesale Only</Badge>
                  ) : (
                    <Badge variant="green" dot>In Stock</Badge>
                  )}
                </div>
                <h3 className="font-semibold text-[#151e16] mb-1 group-hover:text-[#006d34] transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs font-mono text-[#6c7b6c] mb-3">{product.tagline}</p>
                <p className="text-sm text-[#3c4a3d] leading-relaxed line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center gap-1 mt-4 text-xs font-medium text-[#006d34]">
                  View Details <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
