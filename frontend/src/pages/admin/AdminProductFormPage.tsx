import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminProductService } from '../../services/adminService';
import type { Product, ProductCategory } from '../../types';
import { ROUTES, PRODUCT_CATEGORIES } from '../../constants';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { PageSpinner } from '../../components/ui/Spinner';
import { ArrowLeft, Upload, Trash2, Plus, ChevronLeft, ChevronRight, Star, X } from 'lucide-react';
import { useProductById } from '../../hooks/useProducts';
import { getProductImages } from '../../utils';

export default function AdminProductFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = !!id;

  const { product, isLoading: isProductLoading, error: productFetchError } = useProductById(id || '');

  const isLoading = isEditing ? isProductLoading : false;
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ProductCategory>('ebike');
  const [price, setPrice] = useState<string>('');
  const [warrantyMonths, setWarrantyMonths] = useState<string>('');
  const [images, setImages] = useState<string[]>([]);
  const [inStock, setInStock] = useState(true);
  const [isWholesaleOnly, setIsWholesaleOnly] = useState(false);

  // Specs State
  const [specs, setSpecs] = useState({
    chemistry: '',
    nominalVoltage: '',
    capacity: '',
    energy: '',
    cycleLife: '',
    weight: '',
    dimensions: '',
  });

  // BMS Features State
  const [bmsFeatures, setBmsFeatures] = useState([{ title: '', description: '' }]);

  // Applications State
  const [applications, setApplications] = useState(['']);

  useEffect(() => {
    if (isEditing && product) {
      populateForm(product);
    }
    if (isEditing && productFetchError) {
      setError(productFetchError);
    }
  }, [id, isEditing, product, productFetchError]);

  const populateForm = (product: Product) => {
    setName(product.name);
    setSlug(product.slug);
    setTagline(product.tagline);
    setDescription(product.description);
    setCategory(product.category);
    setPrice(product.price ? String(product.price) : '');
    setWarrantyMonths(product.warrantyMonths ? String(product.warrantyMonths) : '');
    setImages(getProductImages(product));
    setInStock(product.inStock);
    setIsWholesaleOnly(product.isWholesaleOnly);
    setSpecs(product.specs || {
      chemistry: '', nominalVoltage: '', capacity: '', energy: '', cycleLife: '', weight: '', dimensions: ''
    });
    setBmsFeatures(product.bmsFeatures?.length ? product.bmsFeatures : [{ title: '', description: '' }]);
    setApplications(product.applications?.length ? product.applications : ['']);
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
    } catch (err: any) {
      setError(err.message || 'Image upload failed');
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError('');

    const payload = {
      name,
      slug,
      tagline,
      description,
      category,
      price: price ? Number(price) : undefined,
      warrantyMonths: warrantyMonths ? Number(warrantyMonths) : null,
      imageUrl: images[0] || '',
      images,
      inStock,
      isWholesaleOnly,
      specs,
      bmsFeatures: bmsFeatures.filter(f => f.title.trim()),
      applications: applications.filter(a => a.trim()),
    };

    try {
      if (isEditing && id) {
        await adminProductService.update(id, payload);
      } else {
        await adminProductService.create(payload);
      }
      navigate(ROUTES.ADMIN_PRODUCTS);
    } catch (err: any) {
      setError(err.message || 'Failed to save product');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <AdminLayout><PageSpinner /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center">
        <button 
          onClick={() => navigate(ROUTES.ADMIN_PRODUCTS)}
          className="mr-4 p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h1>
          <p className="text-gray-500 mt-1">Fill out the details below</p>
        </div>
      </div>

      {error && <ErrorMessage message={error} className="mb-6" />}

      <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl pb-12">
        {/* Basic Info */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Product Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="Slug (URL friendly)" value={slug} onChange={(e) => setSlug(e.target.value.toLowerCase())} required />
            
            <div className="md:col-span-2">
              <Input label="Tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} required />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary bg-white"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                required
              >
                {PRODUCT_CATEGORIES.filter(c => c.value !== 'all').map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>

            <div>
              <Input label="Selling Price (₹ INR)" type="number" step="1" min="0" value={price} onChange={(e) => setPrice(e.target.value)} />
              <p className="text-xs text-gray-400 mt-1">Leave blank to display "Price on Request" to customers.</p>
            </div>

            <div>
              <Input label="Warranty (Months)" type="number" step="1" min="0" value={warrantyMonths} onChange={(e) => setWarrantyMonths(e.target.value)} />
              <p className="text-xs text-gray-400 mt-1">e.g. 12 for 1 year, 24 for 2 years. Leave blank to hide warranty badge.</p>
            </div>
          </div>
        </Card>

        {/* Image & Status */}
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-b pb-2">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Media Gallery &amp; Status</h2>
              <p className="text-xs text-gray-500">Upload multiple product photos. The first photo acts as the main catalog cover.</p>
            </div>
            <span className="text-xs font-mono text-gray-500">{images.length} photo{images.length === 1 ? '' : 's'}</span>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <input
                  type="file"
                  id="imageUpload"
                  className="hidden"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                />
                <label
                  htmlFor="imageUpload"
                  className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <Upload size={16} className="mr-2" />
                  {isUploading ? 'Uploading...' : 'Upload Product Photos'}
                </label>
                <span className="text-xs text-gray-400">Select one or multiple images (max 10MB each)</span>
              </div>

              {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {images.map((url, idx) => (
                    <div
                      key={`${url}-${idx}`}
                      className={`relative rounded-xl border p-1.5 bg-gray-50 transition-all ${
                        idx === 0 ? 'border-[#006d34] ring-1 ring-[#006d34]/30' : 'border-gray-200'
                      }`}
                    >
                      <div className="aspect-square rounded-lg bg-white overflow-hidden border border-gray-100">
                        <img src={url} alt={`Product view ${idx + 1}`} className="w-full h-full object-contain p-1" />
                      </div>

                      {idx === 0 && (
                        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#006d34] text-white text-[10px] font-semibold shadow-sm">
                          <Star size={10} className="fill-current" /> Cover
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="absolute top-2.5 right-2.5 p-1 rounded-full bg-white/90 text-red-600 hover:bg-red-50 border border-gray-200 shadow-sm"
                        title="Remove photo"
                      >
                        <X size={12} />
                      </button>

                      <div className="flex items-center justify-between gap-1 mt-1.5 px-0.5">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveImage(idx, -1)}
                            disabled={idx === 0}
                            className="p-1 rounded border border-gray-200 bg-white text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
                            title="Move left"
                          >
                            <ChevronLeft size={12} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveImage(idx, 1)}
                            disabled={idx === images.length - 1}
                            className="p-1 rounded border border-gray-200 bg-white text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
                            title="Move right"
                          >
                            <ChevronRight size={12} />
                          </button>
                        </div>
                        {idx !== 0 && (
                          <button
                            type="button"
                            onClick={() => handleSetCoverImage(idx)}
                            className="text-[11px] font-medium text-[#006d34] hover:underline"
                          >
                            Set Cover
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-6 pt-4 border-t border-gray-100">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                  checked={inStock}
                  onChange={(e) => setInStock(e.target.checked)}
                />
                <span className="ml-3 text-sm text-gray-700 font-medium">Product is In Stock</span>
              </label>

              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                  checked={isWholesaleOnly}
                  onChange={(e) => setIsWholesaleOnly(e.target.checked)}
                />
                <span className="ml-3 text-sm text-gray-700 font-medium">Wholesale Only</span>
              </label>
            </div>
          </div>
        </Card>

        {/* Specs */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.keys(specs).map((key) => (
              <Input
                key={key}
                label={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                value={(specs as any)[key]}
                onChange={(e) => setSpecs({ ...specs, [key]: e.target.value })}
                required
              />
            ))}
          </div>
        </Card>

        {/* BMS Features */}
        <Card className="p-6">
          <div className="flex justify-between items-center border-b pb-2 mb-4">
            <h2 className="text-lg font-bold text-gray-900">BMS Features</h2>
            <button
              type="button"
              onClick={() => setBmsFeatures([...bmsFeatures, { title: '', description: '' }])}
              className="text-sm flex items-center text-primary hover:text-primary/80"
            >
              <Plus size={16} className="mr-1" /> Add Feature
            </button>
          </div>
          
          <div className="space-y-4">
            {bmsFeatures.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex-1 space-y-3">
                  <Input 
                    placeholder="Feature Title (e.g. Overcharge Protection)" 
                    value={feature.title} 
                    onChange={(e) => {
                      const newF = [...bmsFeatures];
                      newF[idx].title = e.target.value;
                      setBmsFeatures(newF);
                    }} 
                  />
                  <Input 
                    placeholder="Brief description" 
                    value={feature.description} 
                    onChange={(e) => {
                      const newF = [...bmsFeatures];
                      newF[idx].description = e.target.value;
                      setBmsFeatures(newF);
                    }} 
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setBmsFeatures(bmsFeatures.filter((_, i) => i !== idx))}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors mt-1"
                  title="Remove Feature"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
            {bmsFeatures.length === 0 && (
              <p className="text-sm text-gray-500 italic">No BMS features added.</p>
            )}
          </div>
        </Card>

        <div className="flex justify-end gap-4 pt-4">
          <Button type="button" variant="secondary" onClick={() => navigate(ROUTES.ADMIN_PRODUCTS)}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSaving} disabled={isUploading}>
            {isEditing ? 'Save Changes' : 'Create Product'}
          </Button>
        </div>
      </form>
    </AdminLayout>
  );
}
