import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Loader2,
  Plus,
  RefreshCw,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { adminProductService } from '../../services/adminService';
import type { BmsFeature, Product, ProductCategory, ProductSpec } from '../../types';
import {
  BATTERY_STANDARDS,
  CANONICAL_CATEGORIES,
  CHEMISTRY_OPTIONS,
  COMPANY_INFO,
  PRODUCT_CATEGORIES,
  ROUTES,
} from '../../constants';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { Input, Select, Textarea } from '../../components/ui/Input';
import { PageSpinner } from '../../components/ui/Spinner';
import { useProductById } from '../../hooks/useProducts';
import { getProductImages } from '../../utils';

const DEFAULT_SPECS: ProductSpec = {
  chemistry: CHEMISTRY_OPTIONS[0].value,
  nominalVoltage: '',
  capacity: '',
  energy: '',
  cycleLife: BATTERY_STANDARDS.deepCycleLabel,
  weight: '',
  dimensions: '',
};

type SpecTextField = Exclude<keyof ProductSpec, 'chemistry'>;

const SPEC_FIELDS: { key: SpecTextField; label: string; placeholder: string }[] = [
  { key: 'nominalVoltage', label: 'Nominal Voltage', placeholder: 'e.g. 12.8V' },
  { key: 'capacity', label: 'Capacity', placeholder: 'e.g. 12Ah' },
  { key: 'energy', label: 'Energy', placeholder: 'e.g. 153.6Wh' },
  { key: 'cycleLife', label: 'Cycle Life', placeholder: `e.g. ${BATTERY_STANDARDS.deepCycleLabel}` },
  { key: 'weight', label: 'Weight', placeholder: 'e.g. 1.5 kg' },
  { key: 'dimensions', label: 'Dimensions', placeholder: 'e.g. 151 x 98 x 101 mm' },
];

const APPLICATION_SUGGESTIONS = CANONICAL_CATEGORIES.map((c) => c.label);

const CATEGORY_OPTIONS = PRODUCT_CATEGORIES.filter((c) => c.value !== 'all').map((c) => ({
  value: c.value,
  label: c.label,
}));

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export default function AdminProductFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const {
    product,
    isLoading: isProductLoading,
    error: productFetchError,
  } = useProductById(id || '');

  const isLoading = isEditing ? isProductLoading : false;
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  // Basic Info State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ProductCategory>('ebike');
  const [price, setPrice] = useState('');
  const [warrantyMonths, setWarrantyMonths] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [inStock, setInStock] = useState(true);
  const [isWholesaleOnly, setIsWholesaleOnly] = useState(false);

  // Specs State
  const [specs, setSpecs] = useState<ProductSpec>(DEFAULT_SPECS);

  // BMS Features State
  const [bmsFeatures, setBmsFeatures] = useState<BmsFeature[]>([
    { title: '', description: '' },
  ]);

  // Applications State
  const [applications, setApplications] = useState<string[]>([]);
  const [newApplication, setNewApplication] = useState('');

  useEffect(() => {
    if (isEditing && product) {
      populateForm(product);
    }
    if (isEditing && productFetchError) {
      setError(productFetchError);
    }
  }, [id, isEditing, product, productFetchError]);

  const populateForm = (loaded: Product) => {
    setName(loaded.name);
    setSlug(loaded.slug);
    setSlugTouched(true);
    setTagline(loaded.tagline);
    setDescription(loaded.description);
    setCategory(loaded.category);
    setPrice(loaded.price ? String(loaded.price) : '');
    setWarrantyMonths(loaded.warrantyMonths ? String(loaded.warrantyMonths) : '');
    setImages(getProductImages(loaded));
    setInStock(loaded.inStock);
    setIsWholesaleOnly(loaded.isWholesaleOnly);
    setSpecs({
      chemistry: loaded.specs?.chemistry || CHEMISTRY_OPTIONS[0].value,
      nominalVoltage: loaded.specs?.nominalVoltage || '',
      capacity: loaded.specs?.capacity || '',
      energy: loaded.specs?.energy || '',
      cycleLife: loaded.specs?.cycleLife || '',
      weight: loaded.specs?.weight || '',
      dimensions: loaded.specs?.dimensions || '',
    });
    setBmsFeatures(
      loaded.bmsFeatures?.length ? loaded.bmsFeatures : [{ title: '', description: '' }],
    );
    setApplications(loaded.applications?.filter(Boolean) ?? []);
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (!isEditing && !slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleSlugChange = (value: string) => {
    setSlugTouched(true);
    setSlug(slugify(value));
  };

  const handleRegenerateSlug = () => {
    setSlug(slugify(name));
    setSlugTouched(true);
  };

  const handleSpecChange = (key: keyof ProductSpec, value: string) => {
    setSpecs((prev) => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    setIsUploading(true);
    setError('');
    try {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const res = await adminProductService.uploadImage(file);
        uploadedUrls.push(res.url);
      }
      setImages((prev) => Array.from(new Set([...prev, ...uploadedUrls])));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSetCoverImage = (index: number) => {
    if (index === 0) return;
    setImages((prev) => {
      const target = prev[index];
      return [target, ...prev.filter((_, idx) => idx !== index)];
    });
  };

  const handleMoveImage = (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= images.length) return;
    setImages((prev) => {
      const next = [...prev];
      [next[index], next[targetIdx]] = [next[targetIdx], next[index]];
      return next;
    });
  };

  const handleToggleApplication = (label: string) => {
    setApplications((prev) => {
      const exists = prev.some((item) => item.toLowerCase() === label.toLowerCase());
      return exists
        ? prev.filter((item) => item.toLowerCase() !== label.toLowerCase())
        : [...prev, label];
    });
  };

  const handleAddCustomApplication = () => {
    const trimmed = newApplication.trim();
    if (!trimmed) return;
    setApplications((prev) => {
      const exists = prev.some((item) => item.toLowerCase() === trimmed.toLowerCase());
      return exists ? prev : [...prev, trimmed];
    });
    setNewApplication('');
  };

  const handleUpdateBmsFeature = (index: number, field: keyof BmsFeature, value: string) => {
    setBmsFeatures((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item)),
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError('');

    const payload: Partial<Product> = {
      name: name.trim(),
      slug: slugify(slug),
      tagline: tagline.trim(),
      description: description.trim(),
      category,
      price: price ? Number(price) : undefined,
      warrantyMonths: warrantyMonths ? Number(warrantyMonths) : null,
      imageUrl: images[0] || '',
      images,
      inStock,
      isWholesaleOnly,
      specs,
      bmsFeatures: bmsFeatures
        .filter((f) => f.title.trim())
        .map((f) => ({ title: f.title.trim(), description: f.description.trim() })),
      applications: applications.map((a) => a.trim()).filter(Boolean),
    };

    try {
      if (isEditing && id) {
        await adminProductService.update(id, payload);
      } else {
        await adminProductService.create(payload);
      }
      navigate(ROUTES.ADMIN_PRODUCTS);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save product');
    } finally {
      setIsSaving(false);
    }
  };

  const chemistryOptions = CHEMISTRY_OPTIONS.some((o) => o.value === specs.chemistry)
    ? CHEMISTRY_OPTIONS.map((o) => ({ value: o.value, label: o.label }))
    : [
        ...CHEMISTRY_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
        ...(specs.chemistry ? [{ value: specs.chemistry, label: specs.chemistry }] : []),
      ];

  if (isLoading) {
    return (
      <AdminLayout>
        <PageSpinner message="Loading product details..." />
      </AdminLayout>
    );
  }

  if (isEditing && productFetchError && !product) {
    return (
      <AdminLayout>
        <div className="max-w-xl mx-auto py-10 space-y-4">
          <ErrorMessage message={productFetchError} />
          <Link
            to={ROUTES.ADMIN_PRODUCTS}
            className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#006d34] text-white text-sm font-semibold hover:bg-[#005a2b]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl space-y-6 animate-fade-slide-up">
        {/* ── Header ───────────────────────────────────────────────────────── */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Link
              to={ROUTES.ADMIN_PRODUCTS}
              aria-label="Back to products"
              className="mt-0.5 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#dce5d9] text-[#3c4a3d] hover:border-[#006d34] hover:text-[#006d34] transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#006d34]">
                {COMPANY_INFO.shortName} • Product Editor
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
                {isEditing ? 'Edit Product' : 'Add New Product'}
              </h1>
            </div>
          </div>

          {isEditing && slug && (
            <a
              href={`/products/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start sm:self-auto min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#dce5d9] text-xs font-semibold text-[#006d34] hover:border-[#006d34] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Live Page
            </a>
          )}
        </header>

        {error && <ErrorMessage message={error} />}

        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6 pb-4">
          {/* ── 01 Basic Information ───────────────────────────────────────── */}
          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-2 border-b border-[#eef5ec] pb-3 mb-5">
              <span className="px-2 py-0.5 rounded bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                01
              </span>
              <h2 className="text-base sm:text-lg font-bold text-[#151e16]">Basic Information</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <Input
                label="Product Name"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. 12.8V 5Ah Bike Self-Start Battery"
                required
              />

              <div className="flex flex-col gap-1.5 w-full">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="product-slug" className="text-sm font-medium text-[#151e16]">
                    Slug (URL friendly)
                  </label>
                  <button
                    type="button"
                    onClick={handleRegenerateSlug}
                    className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#006d34] hover:underline"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Auto from name
                  </button>
                </div>
                <input
                  id="product-slug"
                  value={slug}
                  onChange={(e) => handleSlugChange(e.target.value)}
                  placeholder="12-8v-5ah-bike-battery"
                  required
                  className="w-full rounded-lg border border-[#bbcbba] bg-white px-4 py-2.5 text-base sm:text-sm font-mono text-[#151e16] placeholder:text-[#6c7b6c] transition-colors duration-150 focus:outline-none focus:border-[#006d34] focus:ring-2 focus:ring-[#006d34]/20"
                />
              </div>

              <div className="sm:col-span-2">
                <Input
                  label="Tagline"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Compact LiFePO₄ self-start pack with Smart BMS"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <Textarea
                  label="Description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Clear, simple description of what this battery powers and why it fits..."
                  required
                />
              </div>

              <Select
                label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                options={CATEGORY_OPTIONS}
                required
              />

              <Input
                label="Selling Price (₹ INR)"
                type="number"
                step="1"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Optional"
                hint='Leave blank to show "Price on Request".'
              />

              <Input
                label="Warranty (Months)"
                type="number"
                step="1"
                min="0"
                value={warrantyMonths}
                onChange={(e) => setWarrantyMonths(e.target.value)}
                placeholder="e.g. 12 or 24"
                hint="Leave blank to hide warranty badge."
              />
            </div>
          </Card>

          {/* ── 02 Media Gallery & Status ──────────────────────────────────── */}
          <Card className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eef5ec] pb-3 mb-5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                  02
                </span>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#151e16]">
                    Media Gallery &amp; Status
                  </h2>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#f3fcef] border border-[#dce5d9] text-[11px] font-mono text-[#3c4a3d]">
                {images.length} photo{images.length === 1 ? '' : 's'}
              </span>
            </div>

            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <input
                  type="file"
                  id="imageUpload"
                  className="hidden"
                  accept="image/*"
                  multiple
                  disabled={isUploading}
                  onChange={handleImageUpload}
                />
                <label
                  htmlFor="imageUpload"
                  className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#006d34]/40 bg-[#f3fcef] text-sm font-semibold text-[#006d34] hover:bg-[#e7f1e4] transition-colors ${
                    isUploading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  {isUploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  {isUploading ? 'Uploading Photos...' : 'Upload Product Photos'}
                </label>
                <span className="text-xs text-[#6c7b6c]">
                  First photo becomes the cover image (max 10MB each).
                </span>
              </div>

              {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {images.map((url, idx) => (
                    <div
                      key={`${url}-${idx}`}
                      className={`relative rounded-xl border p-2 bg-[#f9fdf7] transition-all ${
                        idx === 0
                          ? 'border-[#006d34] ring-1 ring-[#006d34]/30'
                          : 'border-[#dce5d9]'
                      }`}
                    >
                      <div className="aspect-square rounded-lg bg-white overflow-hidden border border-[#eef5ec]">
                        <img
                          src={url}
                          alt={`Product view ${idx + 1}`}
                          className="w-full h-full object-contain p-1.5"
                        />
                      </div>

                      {idx === 0 && (
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#006d34] text-white text-[10px] font-semibold shadow-sm">
                          <Star className="w-2.5 h-2.5 fill-current" /> Cover
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        aria-label={`Remove photo ${idx + 1}`}
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 text-[#ba1a1a] hover:bg-[#ffdad6] border border-[#dce5d9] flex items-center justify-center shadow-sm transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <div className="flex items-center justify-between gap-1 mt-2">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveImage(idx, -1)}
                            disabled={idx === 0}
                            aria-label="Move photo left"
                            className="w-8 h-8 rounded-lg border border-[#dce5d9] bg-white text-[#3c4a3d] hover:bg-[#e7f1e4] flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveImage(idx, 1)}
                            disabled={idx === images.length - 1}
                            aria-label="Move photo right"
                            className="w-8 h-8 rounded-lg border border-[#dce5d9] bg-white text-[#3c4a3d] hover:bg-[#e7f1e4] flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        {idx !== 0 && (
                          <button
                            type="button"
                            onClick={() => handleSetCoverImage(idx)}
                            className="min-h-[32px] px-2 rounded-lg text-[11px] font-semibold text-[#006d34] hover:bg-[#e7f1e4] transition-colors"
                          >
                            Cover
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#eef5ec]">
                <label className="flex items-center gap-3 p-3 rounded-xl bg-[#f9fdf7] border border-[#dce5d9] cursor-pointer min-h-[48px]">
                  <input
                    type="checkbox"
                    className="w-5 h-5 accent-[#006d34] rounded"
                    checked={inStock}
                    onChange={(e) => setInStock(e.target.checked)}
                  />
                  <span className="text-sm font-semibold text-[#151e16]">Product is In Stock</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-[#f9fdf7] border border-[#dce5d9] cursor-pointer min-h-[48px]">
                  <input
                    type="checkbox"
                    className="w-5 h-5 accent-[#006d34] rounded"
                    checked={isWholesaleOnly}
                    onChange={(e) => setIsWholesaleOnly(e.target.checked)}
                  />
                  <span className="text-sm font-semibold text-[#151e16]">Wholesale Only</span>
                </label>
              </div>
            </div>
          </Card>

          {/* ── 03 Technical Specifications ────────────────────────────────── */}
          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-2 border-b border-[#eef5ec] pb-3 mb-5">
              <span className="px-2 py-0.5 rounded bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                03
              </span>
              <h2 className="text-base sm:text-lg font-bold text-[#151e16]">
                Technical Specifications
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Chemistry"
                value={specs.chemistry}
                onChange={(e) => handleSpecChange('chemistry', e.target.value)}
                options={chemistryOptions}
                required
              />

              {SPEC_FIELDS.map(({ key, label, placeholder }) => (
                <Input
                  key={key}
                  label={label}
                  value={specs[key]}
                  placeholder={placeholder}
                  onChange={(e) => handleSpecChange(key, e.target.value)}
                  required
                />
              ))}
            </div>
          </Card>

          {/* ── 04 Compatible Applications (Restored UI!) ──────────────────── */}
          <Card className="p-4 sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-[#eef5ec] pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                  04
                </span>
                <h2 className="text-base sm:text-lg font-bold text-[#151e16]">
                  Compatible Applications
                </h2>
              </div>
              <span className="text-xs font-mono text-[#6c7b6c]">{applications.length} added</span>
            </div>

            <p className="text-xs text-[#6c7b6c] mb-3">
              Tap quick presets below or add custom vehicles / equipment.
            </p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {APPLICATION_SUGGESTIONS.map((label) => {
                const selected = applications.some(
                  (item) => item.toLowerCase() === label.toLowerCase(),
                );
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => handleToggleApplication(label)}
                    className={`px-3 py-1.5 min-h-[36px] rounded-full text-xs font-semibold border transition-all active:scale-95 ${
                      selected
                        ? 'bg-[#006d34] text-white border-[#006d34]'
                        : 'bg-[#f3fcef] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newApplication}
                onChange={(e) => setNewApplication(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomApplication();
                  }
                }}
                placeholder="Add custom use (e.g. Hero Splendor Self-Start)"
                className="flex-1 rounded-lg border border-[#bbcbba] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#151e16] placeholder:text-[#6c7b6c] focus:outline-none focus:border-[#006d34] focus:ring-2 focus:ring-[#006d34]/20"
              />
              <button
                type="button"
                onClick={handleAddCustomApplication}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-[#e7f1e4] text-[#006d34] text-xs sm:text-sm font-semibold hover:bg-[#dce5d9] transition-colors inline-flex items-center gap-1 shrink-0"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>

            {applications.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {applications.map((app) => (
                  <span
                    key={app}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#dce5d9] text-xs font-medium text-[#151e16]"
                  >
                    {app}
                    <button
                      type="button"
                      onClick={() => handleToggleApplication(app)}
                      aria-label={`Remove ${app}`}
                      className="p-0.5 rounded-full text-[#6c7b6c] hover:text-[#ba1a1a] hover:bg-[#ffdad6]/50"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#6c7b6c] italic">No applications selected yet.</p>
            )}
          </Card>

          {/* ── 05 BMS Safety Features ─────────────────────────────────────── */}
          <Card className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eef5ec] pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#e7f1e4] text-[#006d34] text-[11px] font-mono font-bold">
                  05
                </span>
                <h2 className="text-base sm:text-lg font-bold text-[#151e16]">BMS Features</h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  setBmsFeatures((prev) => [...prev, { title: '', description: '' }])
                }
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e7f1e4] text-xs font-semibold text-[#006d34] hover:bg-[#dce5d9] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Feature
              </button>
            </div>

            <div className="space-y-3">
              {bmsFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row items-stretch sm:items-start gap-3 p-3.5 bg-[#f9fdf7] rounded-xl border border-[#dce5d9]"
                >
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input
                      placeholder="Title (e.g. Overcharge Protection)"
                      value={feature.title}
                      onChange={(e) => handleUpdateBmsFeature(idx, 'title', e.target.value)}
                    />
                    <Input
                      placeholder="Short description"
                      value={feature.description}
                      onChange={(e) => handleUpdateBmsFeature(idx, 'description', e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setBmsFeatures((prev) => prev.filter((_, i) => i !== idx))
                    }
                    aria-label="Remove BMS feature"
                    className="min-h-[40px] px-3 sm:px-0 sm:w-10 sm:h-10 rounded-lg text-[#ba1a1a] bg-[#ffdad6]/30 sm:bg-transparent hover:bg-[#ffdad6]/60 flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="sm:hidden">Remove</span>
                  </button>
                </div>
              ))}

              {bmsFeatures.length === 0 && (
                <p className="text-xs text-[#6c7b6c] italic">No BMS features added yet.</p>
              )}
            </div>
          </Card>

          {/* ── Sticky Bottom Action Bar (Mobile + Desktop) ────────────────── */}
          <div className="sticky bottom-3 z-20 rounded-2xl bg-white/95 backdrop-blur-sm border border-[#dce5d9] p-3 sm:p-4 shadow-lg grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5">
            <span className="hidden sm:inline text-xs font-mono text-[#6c7b6c]">
              {isUploading
                ? 'Wait for photo upload to finish before saving...'
                : isEditing
                  ? 'Changes update the live catalog immediately.'
                  : 'New products publish live when saved.'}
            </span>

            <div className="contents sm:flex sm:items-center sm:gap-2.5">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate(ROUTES.ADMIN_PRODUCTS)}
                className="w-full sm:w-auto min-h-[44px]"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                isLoading={isSaving}
                disabled={isUploading}
                className="w-full sm:w-auto min-h-[44px]"
              >
                {isEditing ? 'Save Changes' : 'Create Product'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
