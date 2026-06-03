import api from './api';
import type {
  Product,
  ApiResponse,
  PaginatedResponse,
  ContactFormData,
  PartnerFormData,
  CustomBuildFormData,
} from '../types';

// ─── Products ─────────────────────────────────────────────────────────────────
export const productService = {
  getAll: async (category?: string, search?: string): Promise<PaginatedResponse<Product>> => {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (search) params.append('search', search);
    const res = await api.get<PaginatedResponse<Product>>(`/products?${params.toString()}`);
    return res.data;
  },

  getBySlug: async (slug: string): Promise<ApiResponse<Product>> => {
    const res = await api.get<ApiResponse<Product>>(`/products/${slug}`);
    return res.data;
  },

  getById: async (id: string): Promise<ApiResponse<Product>> => {
    const res = await api.get<ApiResponse<Product>>(`/products/id/${id}`);
    return res.data;
  },
};

// ─── Contact ──────────────────────────────────────────────────────────────────
export const contactService = {
  submit: async (data: ContactFormData): Promise<ApiResponse<null>> => {
    const res = await api.post<ApiResponse<null>>('/contact', data);
    return res.data;
  },
};

// ─── Partner ──────────────────────────────────────────────────────────────────
export const partnerService = {
  submit: async (data: PartnerFormData): Promise<ApiResponse<null>> => {
    const res = await api.post<ApiResponse<null>>('/partner', data);
    return res.data;
  },
};

// ─── Custom Build ─────────────────────────────────────────────────────────────
export const customBuildService = {
  submit: async (data: CustomBuildFormData): Promise<ApiResponse<null>> => {
    const res = await api.post<ApiResponse<null>>('/custom-build', data);
    return res.data;
  },
};
