# ShopEase — MERN E-Commerce Web Application

A full-stack E-Commerce web application built with **React (Vite + Tailwind CSS)**, **Node.js**, **Express.js**, **MongoDB Atlas (Mongoose)**, **JWT**, and **bcrypt**.

---

## Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS, React Router, Axios, React Hot Toast, Lucide Icons
- **Backend:** Node.js, Express.js, Mongoose, bcryptjs, jsonwebtoken, CORS, dotenv
- **Database:** MongoDB Atlas
- **Deployment:** Vercel (Frontend) + Render (Backend) + MongoDB Atlas (Database)

---

## Project Structure

```text
E-Commerce/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/authMiddleware.js
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── seedAdmin.js
│   ├── seedProducts.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   ├── customer/
│   │   │   └── admin/
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
└── README.md
```

---

## Local Setup

### 1. Backend Setup
```bash
cd backend
npm install
```

Create `backend/.env` (using `backend/.env.example` as reference):
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173
PORT=5000
```

Seed the initial admin account and sample products:
```bash
node seedAdmin.js
node seedProducts.js
```

Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
```

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new customer |
| `POST` | `/api/auth/login` | Public | Log in & receive JWT |
| `GET` | `/api/auth/me` | Private | Get logged-in user profile |

### Products (`/api/products`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/products` | Public | List/search/filter products (`search`, `category`, `minPrice`, `maxPrice`) |
| `GET` | `/api/products/:id` | Public | Get single product details |
| `POST` | `/api/products` | Admin | Create product |
| `PUT` | `/api/products/:id` | Admin | Update product |
| `DELETE` | `/api/products/:id` | Admin | Delete product |

### Shopping Cart (`/api/cart`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/cart` | Private | Get cart with server-calculated totals |
| `POST` | `/api/cart` | Private | Add product to cart (stock checked) |
| `PUT` | `/api/cart/:productId` | Private | Update quantity (stock checked) |
| `DELETE` | `/api/cart/:productId` | Private | Remove product from cart |

### Orders (`/api/orders`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/orders` | Private | Place order from cart, verify & reduce stock |
| `GET` | `/api/orders/my-orders` | Private | View customer's own orders |
| `GET` | `/api/orders` | Admin | View all orders |
| `PATCH` | `/api/orders/:id/status` | Admin | Update status (`Processing`, `Shipped`, `Delivered`, `Cancelled`) |

### Admin (`/api/admin`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/admin/dashboard` | Admin | Totals, recent orders, and inventory alerts |

---

## Deployment Guide (MongoDB Atlas + Render + Vercel)

### Step 1: MongoDB Atlas Configuration
1. Open [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. **Database Access**: Create a database user with **Read and write to any database** permission.
3. **Network Access**: Add IP Address `0.0.0.0/0` (Allow Access from Anywhere) so Render can connect.
4. **Connection String**: Copy the Node.js driver URI and include your database name (e.g., `/ecommerce`) before `?`.

### Step 2: Push Project to GitHub
Push the `d:\E-Commerce` repository (containing `frontend/` and `backend/`) to a GitHub repository. Make sure `.env` files are ignored (`.gitignore` is already configured).

### Step 3: Deploy Backend on Render
1. Go to [Render](https://render.com/) → **New +** → **Web Service**.
2. Connect your GitHub repository.
3. Configure service settings:
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add **Environment Variables**:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = a long random secret string
   - `CLIENT_URL` = *(leave blank for now, or update after Step 4 with your Vercel URL)*
   - `PORT` = `5000`
5. Click **Create Web Service** and copy your live Render URL (e.g. `https://shopease-api.onrender.com`).

### Step 4: Deploy Frontend on Vercel
1. Go to [Vercel](https://vercel.com/) → **Add New...** → **Project**.
2. Import the same GitHub repository.
3. Configure project settings:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add **Environment Variable**:
   - `VITE_API_URL` = your Render backend URL (e.g. `https://shopease-api.onrender.com`, without trailing `/`)
5. Click **Deploy** and copy your live Vercel URL (e.g. `https://shopease-store.vercel.app`).

### Step 5: Connect CORS Between Vercel & Render
1. Go back to your **Render** service → **Environment**.
2. Set `CLIENT_URL` to your exact Vercel URL (`https://shopease-store.vercel.app`, without trailing `/`).
3. Save changes (Render will redeploy automatically).
4. Open your Vercel URL and verify products load and login/cart/checkout work end-to-end.
