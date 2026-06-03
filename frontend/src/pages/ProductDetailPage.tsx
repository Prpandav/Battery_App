import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageSquare, Zap } from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import { PageSpinner } from '../components/ui/Spinner';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import type { Product } from '../types';

// ─── Mock product for fallback ─────────────────────────────────────────────────
const MOCK_PRODUCT: Product = {
  _id: '1',
  name: '12V 12Ah Sprayer Battery',
  slug: '12v-12ah-sprayer',
  tagline: 'High-durability lithium-ion cells engineered for continuous sprayer pump operation.',
  description: 'The Dev Lithium 12V 12Ah is purpose-built for agricultural sprayer pumps. Utilising premium LiFePO4 cells, it delivers consistent voltage under sustained motor loads while the integrated BMS protects against all common fault conditions.',
  category: 'sprayer',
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
  bmsFeatures: [
    { title: 'Over-charge Protection', description: 'Prevents voltage spikes above safe limits.' },
    { title: 'Over-discharge Protection', description: 'Safeguards cell integrity at low capacity.' },
    { title: 'Short-circuit Protection', description: 'Instant disconnect on fault detection.' },
    { title: 'Thermal Protection', description: 'Active temperature monitoring and cutoff.' },
  ],
  applications: ['Agricultural Sprayers', 'Small Solar Storage', '12V DC Pumps'],
  relatedProducts: [],
  createdAt: '',
  updatedAt: '',
};

const SPEC_LABELS: Record<string, string> = {
  chemistry: 'CHEMISTRY',
  nominalVoltage: 'NOMINAL VOLTAGE',
  capacity: 'CAPACITY',
  energy: 'ENERGY',
  cycleLife: 'CYCLE LIFE',
  weight: 'WEIGHT',
  dimensions: 'DIMENSIONS',
};

export default function ProductDetailPage() {
  const { id: slug = '' } = useParams<{ id: string }>();
  const { product: apiProduct, isLoading, error } = useProduct(slug);
  const product = apiProduct ?? MOCK_PRODUCT;

  if (isLoading) return <PageSpinner message="Loading product..." />;

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#6c7b6c] mb-8">
        <Link to="/products" className="flex items-center gap-1 hover:text-[#006d34] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Products
        </Link>
        <span>/</span>
        <span className="text-[#151e16] font-medium">{product.name}</span>
      </div>

      {error && (
        <div className="mb-6 p-3 rounded-lg bg-[#ffdad6] text-[#93000a] text-sm">
          API unavailable — showing demo product.
        </div>
      )}

      {/* Hero Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
        {/* Product Image */}
        <div className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#e7f1e4] to-[#dce5d9] h-80 lg:h-auto min-h-[320px] overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-8xl">🔋</span>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="green" dot>In Stock</Badge>
            {product.isWholesaleOnly && <Badge variant="blue">Wholesale Only</Badge>}
          </div>

          <h1 className="text-3xl font-bold text-[#151e16] mb-3">{product.name}</h1>
          <p className="text-[#6c7b6c] leading-relaxed mb-6">{product.tagline}</p>

          {/* Spec Table */}
          <div className="bg-[#f3fcef] rounded-xl border border-[#dce5d9] overflow-hidden mb-6">
            {Object.entries(product.specs).map(([key, value], idx) => (
              <div
                key={key}
                className={`flex items-center justify-between px-4 py-3 ${
                  idx !== Object.entries(product.specs).length - 1
                    ? 'border-b border-[#dce5d9]'
                    : ''
                }`}
              >
                <span className="text-xs font-mono font-medium text-[#6c7b6c] tracking-widest">
                  {SPEC_LABELS[key] || key.toUpperCase()}
                </span>
                <span className="text-sm font-semibold text-[#151e16] text-right">{value}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <Link to="/contact">
              <Button size="lg" rightIcon={<MessageSquare className="w-4 h-4" />}>
                Inquire for Pricing
              </Button>
            </Link>
            <Link to="/partner">
              <Button variant="secondary" size="lg">
                Wholesale Inquiry
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* BMS Features */}
      {product.bmsFeatures.length > 0 && (
        <section className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="w-5 h-5 text-[#006d34]" />
            <h2 className="text-xl font-semibold text-[#151e16]">Battery Management System</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {product.bmsFeatures.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#dce5d9]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#006d34] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#151e16] text-sm">{feature.title}</p>
                  <p className="text-xs text-[#6c7b6c] mt-0.5">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Applications */}
      {product.applications.length > 0 && (
        <section className="mb-14">
          <h2 className="text-xl font-semibold text-[#151e16] mb-6">Engineered Applications</h2>
          <div className="flex flex-wrap gap-3">
            {product.applications.map((app) => (
              <div
                key={app}
                className="px-4 py-2 rounded-lg bg-[#f3fcef] border border-[#dce5d9] text-sm font-medium text-[#3c4a3d]"
              >
                {app}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
