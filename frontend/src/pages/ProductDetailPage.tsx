import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Zap, IndianRupee } from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import { PageSpinner } from '../components/ui/Spinner';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import type { Product } from '../types';
import { getWhatsAppLink } from '../utils';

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
          <p className="text-[#6c7b6c] leading-relaxed mb-5">{product.tagline}</p>

          {/* Price Display */}
          <div className="mb-6 p-4 rounded-xl bg-[#f3fcef] border border-[#dce5d9]">
            <div className="flex items-baseline gap-3">
              <IndianRupee className="w-6 h-6 text-[#006d34] shrink-0 mb-0.5" />
              {product.price ? (
                <div>
                  <span className="text-4xl font-bold text-[#006d34]">
                    {new Intl.NumberFormat('en-IN').format(product.price)}
                  </span>
                  <span className="text-sm text-[#6c7b6c] ml-2 font-medium">INR</span>
                </div>
              ) : (
                <div>
                  <span className="text-2xl font-bold text-[#3c4a3d]">Price on Request</span>
                  <p className="text-xs text-[#6c7b6c] mt-0.5">Contact us via WhatsApp for a custom quote</p>
                </div>
              )}
            </div>
            {/* GST Invoice badge (spec §6, Phase 6) */}
            <div className="mt-3 flex items-center gap-1.5 text-xs text-[#006d34] font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              GST Invoice Available
            </div>
          </div>

          {/* Spec Table */}
          <div className="bg-white rounded-xl border border-[#dce5d9] overflow-hidden mb-6">
            {Object.entries(product.specs).map(([key, value], idx) => (
              <div
                key={key}
                className={`flex items-center justify-between px-4 py-3 ${idx !== Object.entries(product.specs).length - 1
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

          {/* Actions — 2 buttons */}
          <div className="flex flex-wrap gap-3 mb-5">
            {/* Primary: WhatsApp quote */}
            <Button
              size="lg"
              onClick={() => {
                const priceText = product.price
                  ? `₹${new Intl.NumberFormat('en-IN').format(product.price)}`
                  : 'price on request';
                const msg = `Hello! I am interested in the *${product.name}* (${priceText}).\n\n• Chemistry: ${product.specs.chemistry || 'N/A'}\n• Capacity: ${product.specs.capacity || 'N/A'}\n• Voltage: ${product.specs.nominalVoltage || 'N/A'}\n\nCould you please confirm availability and delivery time?`;
                window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
              }}
              className="flex items-center gap-2"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437.002 9.861-4.416 9.863-9.848.001-2.63-1.019-5.101-2.873-6.958C16.402 1.982 13.93 1.962 12.01 1.962c-5.435 0-9.859 4.418-9.863 9.852-.001 1.97.518 3.896 1.5 5.588L2.6 21.4l4.047-1.062zm10.743-6.732c-.302-.152-1.791-.883-2.068-.984-.278-.102-.48-.152-.68.152-.2.304-.775.984-.95 1.186-.176.203-.351.228-.653.076-1.554-.78-2.662-1.285-3.722-3.11-.28-.48.28-.447.801-1.488.088-.178.044-.33-.022-.482-.066-.152-.58-1.4-.795-1.92-.21-.508-.44-.438-.6-.446-.162-.008-.347-.01-.53-.01-.185 0-.486.07-.74.354-.254.283-.97.948-.97 2.31 0 1.361.99 2.68 1.1 2.83 1.11 1.49 2.502 2.62 4.462 3.41.468.19.833.303 1.119.395.47.15.897.129 1.235.078.376-.057 1.79-.733 2.043-1.44.253-.708.253-1.317.177-1.44-.076-.123-.278-.2-.58-.352z" />
              </svg>
              Get Quote on WhatsApp
            </Button>

            {/* Secondary: Wholesale/Bulk formal inquiry form */}
            <Link to="/partner">
              <Button variant="secondary" size="lg">
                Wholesale Inquiry
              </Button>
            </Link>
          </div>

          {/* Trust strip — warranty + Made in Surat (Phase 6) */}
          <div className="flex flex-wrap gap-3">
            {product.warrantyMonths && product.warrantyMonths > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e7f1e4] border border-[#dce5d9] text-xs font-medium text-[#006d34]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                {`${product.warrantyMonths} Month Warranty`}
              </div>
            )}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e7f1e4] border border-[#dce5d9] text-xs font-medium text-[#006d34]">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              BMS Protected
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e7f1e4] border border-[#dce5d9] text-xs font-medium text-[#006d34]">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              Made in Surat, Gujarat
            </div>
          </div>

          {/* Warranty page link */}
          <p className="mt-4 text-xs text-[#6c7b6c]">
            <Link to="/warranty" className="text-[#006d34] hover:underline font-medium">
              Warranty &amp; Support policy
            </Link>{' '}
            — contact us via WhatsApp for warranty claims or technical queries.
          </p>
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
