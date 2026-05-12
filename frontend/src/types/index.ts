// ─── Product Types ───────────────────────────────────────────────────────────
export interface ProductSpec {
  chemistry: string;
  nominalVoltage: string;
  capacity: string;
  energy: string;
  cycleLife: string;
  weight: string;
  dimensions: string;
}

export interface BmsFeature {
  title: string;
  description: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  price?: number;
  imageUrl?: string;
  specs: ProductSpec;
  bmsFeatures: BmsFeature[];
  applications: string[];
  relatedProducts?: string[]; // product IDs
  inStock: boolean;
  isWholesaleOnly: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ProductCategory = 'ebike' | 'sprayer' | 'inverter' | 'solar' | 'custom';

// ─── Inquiry / Contact Types ──────────────────────────────────────────────────
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface PartnerFormData {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  annualVolume: string;
  productInterest: string;
  message: string;
}

export interface CustomBuildFormData {
  name: string;
  email: string;
  phone: string;
  voltage: string;
  capacity: string;
  chemistry: string;
  application: string;
  quantity: string;
  additionalRequirements: string;
}

// ─── API Response Types ───────────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ─── UI State Types ───────────────────────────────────────────────────────────
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export interface FilterState {
  category: ProductCategory | 'all';
  search: string;
}
