import api from './api';
import type {
  Admin,
  Inquiry,
  InquiryStatus,
  DashboardStats,
  Product,
  ApiResponse,
  PaginatedResponse,
} from '../types';

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const adminAuthService = {
  login: async (email: string, password: string): Promise<{ admin: Admin }> => {
    const res = await api.post<ApiResponse<{ admin: Admin }>>('/auth/login', {
      email,
      password,
    });
    return res.data.data;
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
  },

  getMe: async (): Promise<Admin> => {
    const res = await api.get<ApiResponse<Admin>>('/auth/me');
    return res.data.data;
  },

  setup: async (name: string, email: string, password: string): Promise<Admin> => {
    const res = await api.post<ApiResponse<Admin>>('/auth/setup', { name, email, password });
    return res.data.data;
  },
};

// ─── Dashboard ────────────────────────────────────────────────────────────────

export const adminStatsService = {
  getStats: async (): Promise<DashboardStats> => {
    const res = await api.get<ApiResponse<DashboardStats>>('/admin/stats');
    return res.data.data;
  },
};

// ─── Inquiries ────────────────────────────────────────────────────────────────

export interface InquiryParams {
  type?: string;
  status?: InquiryStatus;
  page?: number;
  limit?: number;
}

export const adminInquiryService = {
  getAll: async (params: InquiryParams = {}): Promise<PaginatedResponse<Inquiry>> => {
    const query = new URLSearchParams();
    if (params.type) query.append('type', params.type);
    if (params.status) query.append('status', params.status);
    if (params.page) query.append('page', String(params.page));
    if (params.limit) query.append('limit', String(params.limit));
    const res = await api.get<PaginatedResponse<Inquiry>>(`/admin/inquiries?${query.toString()}`);
    return res.data;
  },

  getById: async (id: string): Promise<Inquiry> => {
    const res = await api.get<ApiResponse<Inquiry>>(`/admin/inquiries/${id}`);
    return res.data.data;
  },

  updateStatus: async (id: string, status: InquiryStatus): Promise<Inquiry> => {
    const res = await api.patch<ApiResponse<Inquiry>>(`/admin/inquiries/${id}/status`, { status });
    return res.data.data;
  },

  exportCSV: async (params: { type?: string; status?: InquiryStatus } = {}): Promise<Blob> => {
    const query = new URLSearchParams();
    if (params.type) query.append('type', params.type);
    if (params.status) query.append('status', params.status);
    const res = await api.get(`/admin/inquiries/export?${query.toString()}`, {
      responseType: 'blob',
    });
    return res.data;
  },
};

// ─── Products (Admin) ─────────────────────────────────────────────────────────

export const adminProductService = {
  create: async (data: Partial<Product>): Promise<Product> => {
    const res = await api.post<ApiResponse<Product>>('/products', data);
    return res.data.data;
  },

  update: async (id: string, data: Partial<Product>): Promise<Product> => {
    const res = await api.put<ApiResponse<Product>>(`/admin/products/${id}`, data);
    return res.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/admin/products/${id}`);
  },

  toggleStock: async (id: string): Promise<Product> => {
    const res = await api.patch<ApiResponse<Product>>(`/admin/products/${id}/stock`);
    return res.data.data;
  },

  uploadImage: async (file: File): Promise<{ url: string; publicId: string }> => {
    const formData = new FormData();
    formData.append('image', file);
    const res = await api.post<ApiResponse<{ url: string; publicId: string }>>(
      '/products/upload-image',
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    );
    return res.data.data;
  },
};
