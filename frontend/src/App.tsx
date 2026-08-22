import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/admin/ProtectedRoute';
import { ROUTES } from './constants';
import { Suspense, lazy } from 'react';
import { PageSpinner } from './components/ui/Spinner';
import ScrollToTop from './components/layout/ScrollToTop';

// ─── Public pages (lazy) ──────────────────────────────────────────────────────
const HomePage = lazy(() => import('./pages/HomePage'));
const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PartnerPage = lazy(() => import('./pages/PartnerPage'));
const CustomBuildPage = lazy(() => import('./pages/CustomBuildPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const WarrantyPage = lazy(() => import('./pages/WarrantyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// ─── Admin pages (lazy) ───────────────────────────────────────────────────────
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminProductsPage = lazy(() => import('./pages/admin/AdminProductsPage'));
const AdminProductFormPage = lazy(() => import('./pages/admin/AdminProductFormPage'));
const AdminInquiriesPage = lazy(() => import('./pages/admin/AdminInquiriesPage'));

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageSpinner />}>
          <Routes>
            {/* ── Admin routes — no public Layout, own chrome in Phase D ── */}
            <Route path={ROUTES.ADMIN_LOGIN} element={<AdminLoginPage />} />

            <Route
              path="/admin/*"
              element={
                <ProtectedRoute>
                  <Routes>
                    <Route index element={<AdminDashboardPage />} />
                    <Route path="products" element={<AdminProductsPage />} />
                    <Route path="products/new" element={<AdminProductFormPage />} />
                    <Route path="products/:id/edit" element={<AdminProductFormPage />} />
                    <Route path="inquiries" element={<AdminInquiriesPage />} />
                  </Routes>
                </ProtectedRoute>
              }
            />

            {/* ── Public routes — shared Navbar + Footer via Layout ── */}
            <Route
              path="/*"
              element={
                <Layout>
                  <Routes>
                    <Route path={ROUTES.HOME} element={<HomePage />} />
                    <Route path={ROUTES.PRODUCTS} element={<CatalogPage />} />
                    <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetailPage />} />
                    <Route path={ROUTES.ABOUT} element={<AboutPage />} />
                    <Route path={ROUTES.CONTACT} element={<ContactPage />} />
                    <Route path={ROUTES.PARTNER} element={<PartnerPage />} />
                    <Route path={ROUTES.CUSTOM_BUILD} element={<CustomBuildPage />} />
                    <Route path={ROUTES.PRIVACY} element={<PrivacyPage />} />
                    <Route path={ROUTES.WARRANTY} element={<WarrantyPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Layout>
              }
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

