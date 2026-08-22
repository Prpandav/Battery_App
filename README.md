# DEV Lithium Battery

A full-stack web application for **DEV Lithium Battery** — a LiFePO₄ battery pack manufacturer based in **Surat, Gujarat, India**.

🌐 **Live:** [devlithiumbattry.vercel.app](https://devlithiumbattry.vercel.app)
🔌 **API:** [devlithiumbattery.onrender.com](https://devlithiumbattery.onrender.com)

---

## Tech Stack

| Layer    | Tech                                              |
|----------|---------------------------------------------------|
| Frontend | React 19 + Vite + TypeScript + Tailwind CSS       |
| Backend  | Node.js + Express 5 + MongoDB (Mongoose)          |
| Auth     | JWT + bcryptjs + HTTP-only cookies                |
| Media    | Cloudinary + Multer (stream-based uploads)        |
| HTTP     | Axios                                             |
| Icons    | Lucide React                                      |
| Routing  | React Router DOM v7                               |

---

## Project Structure

```
Battery_app/
├── frontend/        # React + Vite app (TypeScript)
└── backend/         # Express API (Node.js)
```

---

## Local Development

### Prerequisites
- Node.js v18+
- MongoDB Atlas URI (or local MongoDB)

### 1. Clone
```bash
git clone https://github.com/Prpandav/Battery_App.git
cd Battery_app
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secure_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

```bash
npm run dev    # starts on http://localhost:5000
```

### 3. Frontend setup
```bash
cd frontend
npm install
```

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api/v1
VITE_APP_NAME=DEV Lithium Battery
```

```bash
npm run dev    # starts on http://localhost:5173
```

---

## Admin Panel

| Environment | URL |
|-------------|-----|
| Local       | `http://localhost:5173/admin/login` |
| Production  | `https://devlithiumbattry.vercel.app/admin/login` |

Use the admin credentials created in your MongoDB database.

---

## Pages

| Page            | Route           | Description                                     |
|-----------------|-----------------|-------------------------------------------------|
| Home            | `/`             | Hero, trust indicators, applications, FAQ       |
| Products        | `/products`     | Catalog with filter and search                  |
| Product Detail  | `/products/:id` | Specs, BMS features, pricing, trust badges      |
| About           | `/about`        | Story, applications, gallery                    |
| Custom Build    | `/custom-build` | Custom battery configuration form               |
| Partner         | `/partner`      | Wholesale / dealer inquiry form                 |
| Contact         | `/contact`      | Contact form and WhatsApp                       |
| Warranty        | `/warranty`     | Warranty policy and support                     |
| Privacy Policy  | `/privacy`      | Privacy policy                                  |
| Admin           | `/admin`        | Product, order and inquiry management (protected)|

---

## Features

- **Product Catalog** — real-time filtering, debounced search, category tabs
- **Product Detail** — full specs table, BMS features, pricing in INR, trust badges (GST invoice, warranty, BMS protected, Made in Surat)
- **Custom Build Form** — multi-field battery configurator with WhatsApp + backend inquiry
- **Wholesale Portal** — dealer / bulk order inquiry form
- **Warranty & Support page** — honest policy and direct WhatsApp/phone support
- **Gallery** — workshop and product photo section on About page
- **Floating WhatsApp button** — fixed CTA on all pages with tooltip
- **Admin Dashboard** — protected CRUD for products, inquiries management, image upload via Cloudinary
- **SEO** — Open Graph, Twitter Cards, JSON-LD LocalBusiness schema, `robots.txt`, `sitemap.xml`

---

## Production Notes

- Frontend deployed on **Vercel** (auto-deploy from `main`)
- Backend deployed on **Render** (Web Service)
- `app.set('trust proxy', 1)` is set in `server.js` — required for correct IP identification behind Render's reverse proxy (fixes `express-rate-limit` `ERR_ERL_UNEXPECTED_X_FORWARDED_FOR`)
- Morgan uses `'combined'` format in production, `'dev'` locally
- All 7 npm audit vulnerabilities resolved

---

## License
© 2026 DEV Lithium Battery. All rights reserved.
