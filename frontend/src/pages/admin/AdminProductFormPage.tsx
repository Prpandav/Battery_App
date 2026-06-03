import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminProductService } from '../../services/adminService';
import { productService } from '../../services';
import type { Product, ProductCategory } from '../../types';
import { ROUTES, PRODUCT_CATEGORIES } from '../../constants';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { PageSpinner } from '../../components/ui/Spinner';
import { ArrowLeft, Upload, Trash2, Plus } from 'lucide-react';

export default function AdminProductFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [isLoading, setIsLoading] = useState(isEditing);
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
  const [imageUrl, setImageUrl] = useState('');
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
    if (isEditing && id) {
      // We don't have a getById in productService, so we fetch all and find, 
      // or we use getBySlug if we pass slug. Wait, id is used in the route.
      // We can fetch by slug if we change route or use API. Let's fetch all and filter for now
      // or use admin API if we had getById. Let's use public getBySlug but we need slug.
      // Wait! We can add a simple getById to the public API or admin API.
      // Since we don't have a dedicated getProductById endpoint yet, let's fetch all and find.
      // Or we can assume the id route is actually passing slug? No, the route says :id.
      // Actually, if we look at the list, edit link is /admin/products/:id/edit.
      // A quick way is to fetch all and find the one with this ID.
      setIsLoading(true);
      productService.getAll('all')
        .then((res) => {
          const product = res.data.find(p => p._id === id);
          if (product) {
            populateForm(product);
          } else {
            setError('Product not found');
          }
        })
        .catch((err) => setError(err.message))
        .finally(() => setIsLoading(false));
    }
  }, [id, isEditing]);

  const populateForm = (product: Product) => {
    setName(product.name);
    setSlug(product.slug);
    setTagline(product.tagline);
    setDescription(product.description);
    setCategory(product.category);
    setPrice(product.price ? String(product.price) : '');
    setImageUrl(product.imageUrl || '');
    setInStock(product.inStock);
    setIsWholesaleOnly(product.isWholesaleOnly);
    setSpecs(product.specs || {
      chemistry: '', nominalVoltage: '', capacity: '', energy: '', cycleLife: '', weight: '', dimensions: ''
    });
    setBmsFeatures(product.bmsFeatures?.length ? product.bmsFeatures : [{ title: '', description: '' }]);
    setApplications(product.applications?.length ? product.applications : ['']);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError('');
    try {
      const res = await adminProductService.uploadImage(file);
      setImageUrl(res.url);
    } catch (err: any) {
      setError(err.message || 'Image upload failed');
    } finally {
      setIsUploading(false);
    }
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
      imageUrl,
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

            <Input label="Price ($)" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
        </Card>

        {/* Image & Status */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Media & Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
              <div className="flex items-center gap-4">
                {imageUrl && (
                  <img src={imageUrl} alt="Preview" className="w-20 h-20 object-cover rounded-md border" />
                )}
                <div>
                  <input
                    type="file"
                    id="imageUpload"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                  <label
                    htmlFor="imageUpload"
                    className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <Upload size={16} className="mr-2" />
                    {isUploading ? 'Uploading...' : 'Upload Image'}
                  </label>
                  {imageUrl && (
                     <button type="button" onClick={() => setImageUrl('')} className="text-xs text-red-500 mt-2 hover:underline">Remove Image</button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 justify-center">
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
          <Button type="button" variant="outline" onClick={() => navigate(ROUTES.ADMIN_PRODUCTS)}>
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
