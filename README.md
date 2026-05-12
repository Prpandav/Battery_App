# Dev Lithium Battery

Precision Engineering for the Modern World. A full-stack digital showcase for a lithium battery manufacturer.

## Tech Stack

**Frontend:**
- React 19 + Vite
- TypeScript
- Tailwind CSS
- React Router DOM v7
- Lucide React (Icons)

**Backend:**
- Node.js + Express 5
- MongoDB (Mongoose)
- JWT Authentication

## Project Structure

This repository is split into two main modules:

* `frontend/` - The React application
* `backend/` - The Express API

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB running locally or a MongoDB Atlas URI

### 1. Clone the repository
\`\`\`bash
git clone <repository-url>
cd Battery_app
\`\`\`

### 2. Setup the Backend
\`\`\`bash
cd backend
npm install
\`\`\`

Create a `.env` file in the `backend/` directory:
\`\`\`env
PORT=5000
MONGO_URI=mongodb://localhost:27017/dev_lithium
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
\`\`\`

Seed the database and start the server:
\`\`\`bash
npm run seed  # Populates MongoDB with demo products
npm run dev   # Starts the Express server
\`\`\`

### 3. Setup the Frontend
Open a new terminal window:
\`\`\`bash
cd frontend
npm install
\`\`\`

Create a `.env` file in the `frontend/` directory:
\`\`\`env
VITE_API_URL=http://localhost:5000/api/v1
VITE_APP_NAME="Dev Lithium Battery"
\`\`\`

Start the development server:
\`\`\`bash
npm run dev
\`\`\`

The frontend will be available at [http://localhost:5173](http://localhost:5173).

## Features

- **Product Catalog:** Browse high-performance battery packs with real-time filtering.
- **Product Details:** Detailed specifications, BMS features, and application suitability.
- **Custom Builds:** Dedicated multi-step form to request bespoke battery engineering.
- **Wholesale Portal:** Partner inquiry forms for distributors and OEMs.
- **Contact:** Direct communication pipeline to the engineering team.

## License
© 2026 Dev Lithium Battery. All rights reserved.
