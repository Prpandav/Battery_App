import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  BatteryCharging,
  Check,
  CheckCircle2,
  Cpu,
  MapPin,
  RefreshCw,
  Share2,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import { PageSpinner } from '../components/ui/Spinner';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProductImageGallery } from '../components/products/ProductImageGallery';
import { PRODUCT_CATEGORIES, ROUTES, WHATSAPP_CONFIG } from '../constants';
import type { Product } from '../types';
import { getWhatsAppLink, formatPrice, getProductImages } from '../utils';

// ─── Mock product for fallback when API is offline ───────────────────────────
const MOCK_PRODUCT: Product = {
  _id: '1',
  name: '12V 12Ah Sprayer Battery',
  slug: '12v-12ah-sprayer',
  tagline: 'High-durability LiFePO4 cells engineered for continuous sprayer pump operation.',
  description:
    'The Dev Lithium 12V 12Ah is purpose-built for agricultural sprayer pumps. Utilising premium LiFePO4 cells, it delivers consistent voltage under sustained motor loads while the integrated BMS protects against all common fault conditions.',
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
  chemistry: 'Chemistry',
  nominalVoltage: 'Nominal Voltage',
  capacity: 'Capacity',
  energy: 'Energy',
  cycleLife: 'Cycle Life',
  weight: 'Weight',
  dimensions: 'Dimensions',
};

type DetailTab = 'specs' | 'bms' | 'applications';

export default function ProductDetailPage() {
  const { id: slug = '' } = useParams<{ id: string }>();
  const { product: apiProduct, isLoading, error } = useProduct(slug);
  const product = apiProduct ?? MOCK_PRODUCT;

  const [activeTab, setActiveTab] = useState<DetailTab>('specs');
  const [copiedLink, setCopiedLink] = useState(false);

  // Reset active tab when navigating between products
  useEffect(() => {
    setActiveTab('specs');
  }, [slug]);

  if (isLoading) return <PageSpinner message="Loading product..." />;

  // Merge legacy cover imageUrl + multi-angle images[] cleanly without duplicates
  const galleryImages = getProductImages(product);

  const categoryLabel =
    PRODUCT_CATEGORIES.find((cat) => cat.value === product.category)?.label || product.category;

  const specEntries = Object.entries(product.specs || {}).filter(([, val]) => Boolean(val));
  const hasBmsFeatures = (product.bmsFeatures?.length ?? 0) > 0;
  const hasWarranty = Boolean(product.warrantyMonths && product.warrantyMonths > 0);

  const handleWhatsAppQuote = () => {
    const priceText = product.price ? formatPrice(product.price) : 'price on request';
    const msg = `Hello! I am interested in the *${product.name}* (${priceText}).\n\n• Chemistry: ${product.specs.chemistry || 'N/A'}\n• Capacity: ${product.specs.capacity || 'N/A'}\n• Voltage: ${product.specs.nominalVoltage || 'N/A'}\n• Dimensions: ${product.specs.dimensions || 'N/A'}\n\nCould you please confirm availability and delivery time?`;
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} | DEV Lithium Battery`,
          text: product.tagline,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard copy if user cancels or share fails
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const quickHighlights = [
    { label: 'Voltage', value: product.specs.nominalVoltage, Icon: Zap },
    { label: 'Capacity', value: product.specs.capacity, Icon: BatteryCharging },
    { label: 'Chemistry', value: product.specs.chemistry, Icon: Cpu },
    { label: 'Cycle Life', value: product.specs.cycleLife, Icon: RefreshCw },
  ].filter((item) => Boolean(item.value));

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-6">
      {/* Compact Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-[#6c7b6c] mb-4 sm:mb-5">
        <Link
          to={ROUTES.PRODUCTS}
          className="inline-flex items-center gap-1 hover:text-[#006d34] transition-colors shrink-0 font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Products
        </Link>
        <span className="shrink-0">/</span>
        <Link
          to={`${ROUTES.PRODUCTS}?category=${product.category}`}
          className="hover:text-[#006d34] transition-colors shrink-0 hidden sm:inline"
        >
          {categoryLabel}
        </Link>
        <span className="shrink-0 hidden sm:inline">/</span>
        <span className="text-[#151e16] font-medium truncate">{product.name}</span>
      </nav>

      {error && (
        <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-[#ffdad6] text-[#93000a] text-xs sm:text-sm">
          API unavailable — showing demo product.
        </div>
      )}

      {/* Above-the-Fold Split Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-start">
        {/* Left Column: Multi-Image Gallery (Sticky on Windows/Desktop) */}
        <div className="lg:col-span-6 lg:sticky lg:top-20">
          <ProductImageGallery images={galleryImages} productName={product.name} />

          {/* Compact Desktop Trust Strip under gallery */}
          <div className="hidden lg:grid grid-cols-3 gap-2.5 mt-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#dce5d9] text-xs font-medium text-[#151e16]">
              <ShieldCheck className="w-4 h-4 text-[#006d34] shrink-0" />
              <span className="truncate">
                {hasWarranty ? `${product.warrantyMonths} Mo Warranty` : 'Quality Checked'}
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#dce5d9] text-xs font-medium text-[#151e16]">
              <Zap className="w-4 h-4 text-[#006d34] shrink-0" />
              <span className="truncate">Smart BMS Built-in</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#dce5d9] text-xs font-medium text-[#151e16]">
              <MapPin className="w-4 h-4 text-[#006d34] shrink-0" />
              <span className="truncate">Made in Surat</span>
            </div>
          </div>
        </div>

        {/* Right Column: Compact Buy Box */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#dce5d9] p-4 sm:p-6 shadow-sm">
          {/* Status Badges & Share */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {product.inStock ? (
                <Badge variant="green" dot>In Stock</Badge>
              ) : (
                <Badge variant="red" dot>Out of Stock</Badge>
              )}
              <Badge variant="outline">{categoryLabel}</Badge>
              {product.isWholesaleOnly && <Badge variant="blue">Wholesale Only</Badge>}
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-[#3c4a3d] hover:text-[#006d34] hover:bg-[#f3fcef] border border-[#dce5d9] transition-colors shrink-0"
              aria-label="Share product link"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#006d34]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>
          </div>

          {/* Title & Tagline */}
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#151e16] tracking-tight leading-snug">
            {product.name}
          </h1>
          <p className="text-sm text-[#6c7b6c] mt-1.5 leading-relaxed">
            {product.tagline}
          </p>

          {/* Compact Pricing Block */}
          <div className="mt-4 p-3.5 sm:p-4 rounded-xl bg-[#f3fcef] border border-[#dce5d9]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {product.price ? (
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-bold text-[#006d34]">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-xs font-mono text-[#6c7b6c] uppercase">INR</span>
                </div>
              ) : (
                <div>
                  <span className="text-xl sm:text-2xl font-bold text-[#151e16]">
                    Price on Request
                  </span>
                  <p className="text-xs text-[#6c7b6c]">
                    Direct factory pricing via WhatsApp
                  </p>
                </div>
              )}

              {hasWarranty && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-xs font-semibold text-[#006d34]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {product.warrantyMonths} Months Warranty
                </span>
              )}
            </div>

            <div className="mt-2.5 pt-2.5 border-t border-[#dce5d9]/80 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#3c4a3d] font-medium">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#006d34]" />
                GST Invoice Available
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#006d34]" />
                Direct Manufacturer Support
              </span>
            </div>
          </div>

          {/* 4-Chip At-a-Glance Highlights (Replaces oversized full table in hero) */}
          {quickHighlights.length > 0 && (
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {quickHighlights.map(({ label, value, Icon }) => (
                <div
                  key={label}
                  className="rounded-xl bg-[#f9fdf7] border border-[#dce5d9] px-3 py-2.5"
                >
                  <div className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#6c7b6c]">
                    <Icon className="w-3 h-3 text-[#006d34] shrink-0" />
                    <span>{label}</span>
                  </div>
                  <p className="text-sm font-bold text-[#151e16] mt-0.5 truncate" title={value}>
                    {value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Primary Conversion Actions */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Button
              size="lg"
              onClick={handleWhatsAppQuote}
              className="w-full justify-center"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437.002 9.861-4.416 9.863-9.848.001-2.63-1.019-5.101-2.873-6.958C16.402 1.982 13.93 1.962 12.01 1.962c-5.435 0-9.859 4.418-9.863 9.852-.001 1.97.518 3.896 1.5 5.588L2.6 21.4l4.047-1.062zm10.743-6.732c-.302-.152-1.791-.883-2.068-.984-.278-.102-.48-.152-.68.152-.2.304-.775.984-.95 1.186-.176.203-.351.228-.653.076-1.554-.78-2.662-1.285-3.722-3.11-.28-.48.28-.447.801-1.488.088-.178.044-.33-.022-.482-.066-.152-.58-1.4-.795-1.92-.21-.508-.44-.438-.6-.446-.162-.008-.347-.01-.53-.01-.185 0-.486.07-.74.354-.254.283-.97.948-.97 2.31 0 1.361.99 2.68 1.1 2.83 1.11 1.49 2.502 2.62 4.462 3.41.468.19.833.303 1.119.395.47.15.897.129 1.235.078.376-.057 1.79-.733 2.043-1.44.253-.708.253-1.317.177-1.44-.076-.123-.278-.2-.58-.352z" />
              </svg>
              Get Quote on WhatsApp
            </Button>

            <Link to={ROUTES.PARTNER} className="block w-full">
              <Button variant="secondary" size="lg" className="w-full justify-center">
                Wholesale Inquiry
              </Button>
            </Link>
          </div>

          {/* Secondary Utility Row */}
          <div className="mt-3.5 pt-3 border-t border-[#eef5ec] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6c7b6c]">
            <span>
              Need custom dimensions or voltage?{' '}
              <Link to={ROUTES.CUSTOM_BUILD} className="text-[#006d34] font-semibold hover:underline">
                Custom Build →
              </Link>
            </span>
            <Link to={ROUTES.WARRANTY} className="text-[#006d34] font-medium hover:underline">
              Warranty &amp; Support Policy
            </Link>
          </div>

          {/* Compact Trust Strip on Mobile/Tablet */}
          <div className="mt-3.5 flex flex-wrap gap-2 lg:hidden">
            {hasWarranty && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#e7f1e4] text-[11px] font-medium text-[#006d34]">
                <ShieldCheck className="w-3 h-3" />
                {product.warrantyMonths} Mo Warranty
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#e7f1e4] text-[11px] font-medium text-[#006d34]">
              <Zap className="w-3 h-3" />
              BMS Protected
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#e7f1e4] text-[11px] font-medium text-[#006d34]">
              <MapPin className="w-3 h-3" />
              Made in Surat
            </span>
          </div>
        </div>
      </div>

      {/* Tabbed Engineering Details Drawer (Keeps page height clean & compact) */}
      <section className="mt-7 sm:mt-10 bg-white rounded-2xl border border-[#dce5d9] shadow-sm overflow-hidden">
        {/* Interactive Segmented Tab Bar */}
        <div
          role="tablist"
          aria-label="Product technical details"
          className="flex items-center gap-1.5 overflow-x-auto bg-[#f3fcef] border-b border-[#dce5d9] px-3 py-2.5 sm:px-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'specs'}
            onClick={() => setActiveTab('specs')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === 'specs'
                ? 'bg-[#006d34] text-white shadow-sm'
                : 'text-[#3c4a3d] hover:bg-[#e7f1e4] hover:text-[#006d34]'
            }`}
          >
            Specs &amp; Overview
          </button>

          {hasBmsFeatures && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'bms'}
              onClick={() => setActiveTab('bms')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === 'bms'
                  ? 'bg-[#006d34] text-white shadow-sm'
                  : 'text-[#3c4a3d] hover:bg-[#e7f1e4] hover:text-[#006d34]'
              }`}
            >
              <span>BMS Protection</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                  activeTab === 'bms' ? 'bg-white/20 text-white' : 'bg-[#dce5d9] text-[#151e16]'
                }`}
              >
                {product.bmsFeatures.length}
              </span>
            </button>
          )}

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'applications'}
            onClick={() => setActiveTab('applications')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === 'applications'
                ? 'bg-[#006d34] text-white shadow-sm'
                : 'text-[#3c4a3d] hover:bg-[#e7f1e4] hover:text-[#006d34]'
            }`}
          >
            Applications &amp; Support
          </button>
        </div>

        {/* Tab Panel 1: Specs & Overview */}
        {activeTab === 'specs' && (
          <div role="tabpanel" className="p-4 sm:p-6 space-y-5">
            {product.description && (
              <div>
                <h2 className="text-xs font-mono uppercase tracking-widest text-[#006d34] font-semibold mb-1.5">
                  Product Overview
                </h2>
                <p className="text-sm sm:text-[15px] text-[#3c4a3d] leading-relaxed max-w-4xl">
                  {product.description}
                </p>
              </div>
            )}

            {specEntries.length > 0 && (
              <div>
                <h2 className="text-xs font-mono uppercase tracking-widest text-[#006d34] font-semibold mb-2.5">
                  Technical Specifications
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#dce5d9] rounded-xl border border-[#dce5d9] overflow-hidden">
                  {specEntries.map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-4 bg-white px-4 py-3"
                    >
                      <span className="text-xs font-mono font-medium text-[#6c7b6c] uppercase tracking-wider">
                        {SPEC_LABELS[key] || key}
                      </span>
                      <span className="text-sm font-semibold text-[#151e16] text-right">
                        {value}
                      </span>
                    </div>
                  ))}
                  {specEntries.length % 2 !== 0 && (
                    <div className="hidden md:block bg-[#fafdf9]" aria-hidden="true" />
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab Panel 2: BMS Protection */}
        {activeTab === 'bms' && hasBmsFeatures && (
          <div role="tabpanel" className="p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-[#006d34]" />
              <h2 className="text-sm sm:text-base font-semibold text-[#151e16]">
                Integrated Battery Management System (BMS)
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.bmsFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#f9fdf7] border border-[#dce5d9]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#006d34] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#151e16] text-sm">{feature.title}</p>
                    <p className="text-xs text-[#6c7b6c] mt-0.5 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Panel 3: Applications & Direct Support */}
        {activeTab === 'applications' && (
          <div role="tabpanel" className="p-4 sm:p-6 space-y-5">
            {product.applications.length > 0 && (
              <div>
                <h2 className="text-xs font-mono uppercase tracking-widest text-[#006d34] font-semibold mb-2.5">
                  Compatible Applications
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <span
                      key={app}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f3fcef] border border-[#dce5d9] text-xs sm:text-sm font-medium text-[#151e16]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#006d34]" />
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 rounded-xl bg-[#f3fcef] border border-[#dce5d9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#151e16]">
                  DEV Lithium Battery — Manufacturer Support
                </p>
                <p className="text-xs text-[#3c4a3d] mt-0.5">
                  Manufactured in Surat, Gujarat • Helpline {WHATSAPP_CONFIG.number}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  to={ROUTES.WARRANTY}
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#bbcbba] text-xs font-semibold text-[#006d34] hover:bg-[#e7f1e4] transition-colors"
                >
                  Warranty Policy
                </Link>
                <Link
                  to={ROUTES.CONTACT}
                  className="px-3 py-1.5 rounded-lg bg-[#006d34] text-white text-xs font-semibold hover:bg-[#005a2b] transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
