// ─── App Constants ────────────────────────────────────────────────────────────

export const APP_NAME = 'DEV Lithium Battery';
export const APP_TAGLINE = 'Reliable LiFePO₄ Battery Solutions for Bike Battery, Agriculture, Solar, Backup Power & Custom Applications';
export const APP_YEAR = new Date().getFullYear();

export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/products/:id',
  ABOUT: '/about',
  CONTACT: '/contact',
  PARTNER: '/partner',
  CUSTOM_BUILD: '/custom-build',
  PRIVACY: '/privacy',
  WARRANTY: '/warranty',
  // Admin
  ADMIN_LOGIN: '/admin/login',
  ADMIN_DASHBOARD: '/admin',
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_PRODUCT_NEW: '/admin/products/new',
  ADMIN_PRODUCT_EDIT: '/admin/products/:id/edit',
  ADMIN_INQUIRIES: '/admin/inquiries',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: ROUTES.HOME },
  { label: 'Products', href: ROUTES.PRODUCTS },
  { label: 'Custom Builds', href: ROUTES.CUSTOM_BUILD },
  { label: 'Partner With Us', href: ROUTES.PARTNER },
  { label: 'About', href: ROUTES.ABOUT },
] as const;

export const FOOTER_LINKS = {
  quickLinks: [
    { label: 'Home', href: ROUTES.HOME },
    { label: 'Products', href: ROUTES.PRODUCTS },
    { label: 'Become a Dealer', href: ROUTES.PARTNER },
    { label: 'About Us', href: ROUTES.ABOUT },
    { label: 'Contact Us', href: ROUTES.CONTACT },
    { label: 'Warranty & Support', href: ROUTES.WARRANTY },
    { label: 'Privacy Policy', href: ROUTES.PRIVACY },
  ],
  applications: [
    { label: 'Bike Battery', href: `${ROUTES.PRODUCTS}?category=ebike` },
    { label: 'Agriculture / Sprayer', href: `${ROUTES.PRODUCTS}?category=sprayer` },
    { label: 'Solar & Backup', href: `${ROUTES.PRODUCTS}?category=solar` },
    { label: 'Inverter / UPS', href: `${ROUTES.PRODUCTS}?category=inverter` },
    { label: 'Custom Battery Packs', href: ROUTES.CUSTOM_BUILD },
  ],
} as const;

export const PRODUCT_CATEGORIES = [
  { value: 'all', label: 'All Products' },
  { value: 'ebike', label: 'E-Bike Packs' },
  { value: 'sprayer', label: 'Agricultural Sprayer' },
  { value: 'inverter', label: 'Inverter Systems' },
  { value: 'solar', label: 'Solar Storage' },
  { value: 'custom', label: 'Custom Builds' },
] as const;

export const CHEMISTRY_OPTIONS = [
  { value: 'LiFePO4', label: 'LiFePO4 (Lithium Iron Phosphate)' },
  { value: 'NMC', label: 'NMC (Lithium Nickel Manganese Cobalt)' },
  { value: 'LTO', label: 'LTO (Lithium Titanate)' },
] as const;

export const VOLUME_OPTIONS = [
  { value: '1-10', label: '1 – 10 units' },
  { value: '11-50', label: '11 – 50 units' },
  { value: '51-200', label: '51 – 200 units' },
  { value: '200+', label: '200+ units' },
] as const;

// Design tokens (mirror of Stitch design system)
export const COLORS = {
  primary: '#006d34',
  primaryCta: '#00d26a',
  background: '#f3fcef',
  surface: '#ffffff',
  onSurface: '#151e16',
  secondary: '#565e74',
  outline: '#6c7b6c',
  error: '#ba1a1a',
} as const;

export const WHATSAPP_CONFIG = {
  number: '+91 72290 59071',
  defaultMessage: 'Hello! I would like to inquire about your lithium battery products.',
} as const;

