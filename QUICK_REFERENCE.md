# Quick Reference Guide

## 🚀 Quick Start (5 Minutes)

### 1. Clone & Setup
```bash
# Setup Frontend
cd client && npm install && npm run dev

# Setup Backend (new terminal)
cd server && npm install && npm run dev

# Visit http://localhost:5173
```

### 2. Seed Data
```bash
cd server && npm run seed
```

### 3. Login Credentials
```
Admin:
  Email: admin@example.com
  Password: admin123

User:
  Email: user@example.com
  Password: password123
```

---

## 📁 Important Files

### Frontend
| File | Purpose |
|------|---------|
| `src/App.jsx` | Main routing |
| `src/context/AuthContext.jsx` | User authentication |
| `src/context/CartContext.jsx` | Shopping cart |
| `src/services/api.js` | API client |
| `src/pages/*.jsx` | Page components |

### Backend
| File | Purpose |
|------|---------|
| `src/server.js` | Server entry |
| `src/app.js` | Express setup |
| `src/models/*.js` | Database models |
| `src/controllers/*.js` | Business logic |
| `src/routes/*.js` | API endpoints |

---

## 🌐 API Endpoints

### Auth
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
```

### Products
```
GET    /api/products (search, filter, sort, paginate)
GET    /api/products/:id
POST   /api/products (admin)
PUT    /api/products/:id (admin)
DELETE /api/products/:id (admin)
```

### Orders
```
POST   /api/orders
GET    /api/orders/my-orders
GET    /api/orders/:id
PUT    /api/orders/:id/status (admin)
```

### Admin
```
GET    /api/admin/stats
```

---

## 🔧 Environment Variables

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=EStore
```

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=dev-secret-key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

---

## 📦 Dependencies

### Frontend
- react, react-dom, react-router-dom
- axios, react-hook-form
- tailwindcss, lucide-react

### Backend
- express, mongoose, jsonwebtoken
- bcryptjs, cors, helmet, dotenv

---

## 🎯 Main Features

### User
- ✅ Browse products
- ✅ Search & filter
- ✅ Product details
- ✅ Shopping cart
- ✅ Checkout
- ✅ Order history
- ✅ Responsive design

### Admin
- ✅ Dashboard stats
- ✅ Add/edit/delete products
- ✅ Manage inventory
- ✅ View orders

---

## 🚀 Deployment

### Frontend (Vercel)
```bash
1. Push to GitHub
2. Import in Vercel
3. Set VITE_API_URL
4. Deploy
```

### Backend (Render)
```bash
1. Set up MongoDB Atlas
2. Push to GitHub
3. Create Web Service
4. Set environment variables
5. Deploy
```

---

## 📊 Database Models

### User
- name, email, password (hashed)
- role (user/admin)
- timestamps

### Product
- name, description, price
- stock, category, rating
- image, sku
- timestamps

### Order
- user reference
- items array
- total, status
- shippingAddress
- paymentStatus
- timestamps

---

## 🔒 Security

- ✅ JWT authentication
- ✅ Password hashing
- ✅ Role-based access
- ✅ Input validation
- ✅ CORS enabled
- ✅ Security headers
- ✅ Error handling

---

## ⚡ Performance

- ✅ Code splitting
- ✅ Lazy loading
- ✅ Database indexes
- ✅ Pagination
- ✅ Minification
- ✅ Cache headers

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS error | Check FRONTEND_URL in backend .env |
| Cart not saving | Clear localStorage, hard refresh |
| Admin dashboard 403 | Login with admin account |
| MongoDB fails | Check connection string and IP whitelist |
| API 500 error | Check server console logs |

---

## 📱 Routes

### Public Routes
- `/` - Home
- `/products` - Product listing
- `/products/:id` - Product details
- `/cart` - Shopping cart
- `/login` - Login page
- `/register` - Registration page
- `/*` - 404 Not Found

### Protected Routes
- `/checkout` - Checkout page
- `/orders` - Order history

### Admin Routes
- `/admin` - Admin dashboard

---

## 💾 Database Setup

### MongoDB Local
```bash
mongod
```

### MongoDB Atlas
1. Create account
2. Create cluster
3. Add user
4. Get connection string
5. Update .env

---

## 📝 Scripts

### Frontend
```bash
npm run dev      # Dev server
npm run build    # Production build
npm run preview  # Preview build
```

### Backend
```bash
npm run dev      # Dev with reload
npm start        # Production
npm run seed     # Seed database
```

---

## 🎨 UI Components

- Navbar with cart
- Footer
- ProductCard
- ProductGrid
- ProductControls
- CartItem
- Loader, Error, EmptyState
- Forms (Login, Register, Checkout)

---

## 🔑 Key Technologies

| Frontend | Backend | Database |
|----------|---------|----------|
| React | Express | MongoDB |
| Vite | Node.js | Mongoose |
| Tailwind | JWT | Atlas |
| Router | bcryptjs | Indexes |

---

## 📞 Support

- Check README.md for detailed docs
- See DEPLOYMENT_*.md for deployment
- Review OPTIMIZATION_CHECKLIST.md for performance
- Check PROJECT_STRUCTURE.md for architecture

---

**Last Updated:** 2024
**Version:** 1.0.0
**Status:** Production Ready ✅
