// ─── App & Company Single Source of Truth ─────────────────────────────────────

export const APP_NAME = 'DEV Lithium Battery';
export const APP_TAGLINE =
  'Reliable LiFePO₄ Battery Solutions for Bike Self-Start, Agri Sprayer Pump, Solar Battery, Inverter/UPS & Custom Battery Packs';
export const APP_YEAR = new Date().getFullYear();

export const COMPANY_INFO = {
  name: APP_NAME,
  shortName: 'DEV Lithium',
  location: 'Surat, Gujarat, India',
  shortLocation: 'Surat, Gujarat',
  city: 'Surat',
  phoneDisplay: '+91 72290 59071',
  phoneE164: '+917229059071',
  phoneHref: 'tel:+917229059071',
  supportHours: 'Mon–Sat, 9:00 AM – 6:00 PM IST',
  supportHoursShort: 'Mon–Sat, 9 AM – 6 PM IST',
  workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as readonly string[],
  openHour: 9,
  closeHour: 18,
  timezone: 'Asia/Kolkata',
} as const;

export const BATTERY_STANDARDS = {
  chemistry: 'LiFePO₄',
  chemistryFull: 'LiFePO₄ (Lithium Iron Phosphate)',
  cellVoltage: 3.2,
  deepCycleRange: '1,500–2,000',
  deepCycleLabel: '1,500–2,000 Cycles',
  charger12vMax: '14.4V–14.6V',
} as const;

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

// ─── Canonical Battery Categories (Used across entire site) ───────────────────
export const CANONICAL_CATEGORIES = [
  {
    value: 'ebike',
    label: 'Bike Self-Start',
    shortDesc: 'Instant engine cranking in a compact, lightweight 12.8V pack.',
    route: `${ROUTES.PRODUCTS}?category=ebike`,
  },
  {
    value: 'sprayer',
    label: 'Agri Sprayer Pump',
    shortDesc: 'Steady pump pressure for long spraying shifts with less back weight.',
    route: `${ROUTES.PRODUCTS}?category=sprayer`,
  },
  {
    value: 'solar',
    label: 'Solar Battery',
    shortDesc: 'Fast solar charging with 1,500–2,000 deep-cycle reliability.',
    route: `${ROUTES.PRODUCTS}?category=solar`,
  },
  {
    value: 'inverter',
    label: 'Inverter/UPS',
    shortDesc: 'Safe, sealed indoor backup power with no water refills or fumes.',
    route: `${ROUTES.PRODUCTS}?category=inverter`,
  },
  {
    value: 'custom',
    label: 'Custom Battery Packs',
    shortDesc: 'Custom voltage, Ah capacity, and box size built to your setup.',
    route: ROUTES.CUSTOM_BUILD,
  },
] as const;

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
  applications: CANONICAL_CATEGORIES.map((cat) => ({
    label: cat.label,
    href: cat.route,
  })),
} as const;

export const PRODUCT_CATEGORIES = [
  { value: 'all', label: 'All Products' },
  ...CANONICAL_CATEGORIES.map((cat) => ({
    value: cat.value,
    label: cat.label,
  })),
] as const;

export const CHEMISTRY_OPTIONS = [
  { value: 'LiFePO4', label: BATTERY_STANDARDS.chemistryFull },
] as const;

export const VOLUME_OPTIONS = [
  { value: '1-10', label: '1 – 10 units' },
  { value: '11-50', label: '11 – 50 units' },
  { value: '51-200', label: '51 – 200 units' },
  { value: '200+', label: '200+ units' },
] as const;

export const WHATSAPP_CONFIG = {
  number: COMPANY_INFO.phoneDisplay,
  defaultMessage: `Hello ${COMPANY_INFO.name}, I would like to inquire about your ${BATTERY_STANDARDS.chemistry} battery products.`,
} as const;
