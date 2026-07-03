**EStore - Full-Stack E-commerce Application**

Welcome to the production-ready e-commerce platform! This guide covers setup, configuration, and deployment.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Tech Stack](#tech-stack)
4. [Local Setup](#local-setup)
5. [Environment Variables](#environment-variables)
6. [Running the Application](#running-the-application)
7. [API Documentation](#api-documentation)
8. [Deployment](#deployment)
9. [Features](#features)
10. [Project Structure](#project-structure)

---

## Project Overview

**EStore** is a modern, full-stack e-commerce platform designed as a capstone project. It demonstrates professional web development practices including:

- ✅ Modern React with Vite for fast development
- ✅ Scalable Express.js backend with JWT authentication
- ✅ MongoDB database with Mongoose ODM
- ✅ Role-based access control (Admin/User)
- ✅ Cart management with persistent storage
- ✅ Order tracking and management
- ✅ Responsive design with Tailwind CSS
- ✅ Production-ready deployment on Vercel + Render
- ✅ Clean code architecture with separation of concerns

---

## Architecture

### Frontend Architecture
```
client/
├── src/
│   ├── app/                    # Main app component
│   ├── assets/                 # Images and static files
│   ├── components/
│   │   ├── common/            # Reusable components (Loader, Error, Empty states)
│   │   ├── layout/            # Layout components (Navbar, Footer, MainLayout)
│   │   ├── product/           # Product-related components
│   │   └── cart/              # Cart-related components
│   ├── pages/                 # Page components (Home, Products, Cart, Checkout, etc.)
│   ├── routes/                # Route protection (ProtectedRoute, AdminRoute)
│   ├── hooks/                 # Custom hooks (useAuth, useCart, useFetch)
│   ├── context/               # Context API (AuthContext, CartContext)
│   ├── services/              # API service layer
│   ├── utils/                 # Helper functions
│   ├── styles/                # Global CSS and Tailwind
│   ├── App.jsx                # Main routing setup
│   └── main.jsx               # Entry point
```

### Backend Architecture
```
server/
├── src/
│   ├── config/                # Database configuration
│   ├── controllers/           # Business logic handlers
│   ├── middleware/            # Auth, error handling, validation
│   ├── models/                # Mongoose schemas (User, Product, Order)
│   ├── routes/                # API endpoints
│   ├── services/              # Business logic services
│   ├── utils/                 # Helper functions (JWT, validation)
│   ├── seed/                  # Database seeding
│   ├── app.js                 # Express app setup
│   └── server.js              # Server entry point
```

---

## Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Hook Form** - Form state management
- **Lucide React** - Icon library
- **Context API** - State management

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM library
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **dotenv** - Environment variables

### Deployment
- **Frontend**: Vercel or Netlify
- **Backend**: Render
- **Database**: MongoDB Atlas

---

## Local Setup

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas account)
- Git

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/ecommerce.git
cd ecommerce
```

### 2. Frontend Setup
```bash
cd client
npm install
cp .env.example .env.local
```

Edit `.env.local`:
```
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=EStore
```

### 3. Backend Setup
```bash
cd ../server
npm install
cp .env.example .env
```

Edit `.env`:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=dev-secret-key-change-in-production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

### 4. MongoDB Setup (Local)

**Option A: Using MongoDB Community Edition**
```bash
# Windows: Download from https://www.mongodb.com/try/download/community
# macOS: brew install mongodb-community
# Linux: Follow official docs
mongod
```

**Option B: Using MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create account and cluster
3. Get connection string
4. Update MONGODB_URI in `.env`

### 5. Seed Sample Data
```bash
cd server
npm run seed
```

This creates:
- Admin user: `admin@example.com` / `admin123`
- Regular user: `user@example.com` / `password123`
- 12 sample products

---

## Environment Variables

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
JWT_SECRET=your-secret-key-change-this
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

**Production Environment Variables**:
- Change `JWT_SECRET` to a strong, random string
- Update `MONGODB_URI` with production database
- Set `NODE_ENV=production`
- Update `FRONTEND_URL` to production domain

---

## Running the Application

### Development Mode

**Terminal 1 - Backend**:
```bash
cd server
npm run dev
# Runs with auto-reload on port 5000
```

**Terminal 2 - Frontend**:
```bash
cd client
npm run dev
# Runs with hot reload on http://localhost:5173
```

**Access**: Open http://localhost:5173 in browser

### Production Build

**Frontend**:
```bash
cd client
npm run build
npm run preview
```

**Backend**:
```bash
cd server
npm start
```

---

## API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer {token}
```

### Products Endpoints

#### Get All Products
```http
GET /api/products?search=headphones&category=Electronics&sort=price-low&page=1&limit=20
```

#### Get Product by ID
```http
GET /api/products/:id
```

#### Create Product (Admin Only)
```http
POST /api/products
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "Product Name",
  "description": "Description",
  "price": 99.99,
  "stock": 50,
  "category": "Electronics",
  "image": "https://example.com/image.jpg"
}
```

#### Update Product (Admin Only)
```http
PUT /api/products/:id
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "Updated Name",
  "price": 89.99,
  "stock": 45
}
```

#### Delete Product (Admin Only)
```http
DELETE /api/products/:id
Authorization: Bearer {admin_token}
```

### Orders Endpoints

#### Create Order
```http
POST /api/orders
Authorization: Bearer {token}
Content-Type: application/json

{
  "items": [
    {
      "product": "productId",
      "name": "Product Name",
      "price": 99.99,
      "quantity": 1
    }
  ],
  "total": 109.99,
  "shippingAddress": {
    "fullName": "John Doe",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  }
}
```

#### Get My Orders
```http
GET /api/orders/my-orders
Authorization: Bearer {token}
```

#### Get Order by ID
```http
GET /api/orders/:id
Authorization: Bearer {token}
```

### Admin Endpoints

#### Get Dashboard Stats
```http
GET /api/admin/stats
Authorization: Bearer {admin_token}
```

**Response**:
```json
{
  "totalProducts": 12,
  "totalOrders": 45,
  "totalUsers": 28,
  "totalRevenue": 15450.50
}
```

---

## Deployment

### Step 1: Deploy Backend (Render)

See [DEPLOYMENT_BACKEND.md](DEPLOYMENT_BACKEND.md) for detailed steps:

1. Set up MongoDB Atlas
2. Push code to GitHub
3. Create Render Web Service
4. Set environment variables
5. Deploy

**Your Backend URL**: https://ecommerce-api.render.com (example)

### Step 2: Deploy Frontend (Vercel)

See [DEPLOYMENT_FRONTEND.md](DEPLOYMENT_FRONTEND.md) for detailed steps:

1. Push code to GitHub
2. Connect to Vercel
3. Set environment variables:
   - `VITE_API_URL`: Your Render backend URL
4. Deploy

**Your Frontend URL**: https://estore.vercel.app (example)

### Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Backend code pushed to GitHub
- [ ] Backend deployed on Render
- [ ] Backend URL obtained
- [ ] Frontend code pushed to GitHub
- [ ] Frontend environment variables updated
- [ ] Frontend deployed on Vercel
- [ ] Test all API endpoints
- [ ] Seed production database
- [ ] Test user registration and login
- [ ] Test product browsing and cart functionality
- [ ] Test checkout and order creation
- [ ] Test admin dashboard

---

## Features

### User Features
✅ Browse products with search and filters
✅ View detailed product information
✅ Add/remove items to shopping cart
✅ User registration and login
✅ Persistent cart storage (localStorage)
✅ Checkout and order placement
✅ View order history
✅ Responsive design (mobile, tablet, desktop)

### Admin Features
✅ Admin login (separate role)
✅ Dashboard with statistics
✅ Add new products
✅ Edit existing products
✅ Delete products
✅ Manage inventory
✅ View all orders
✅ View user statistics

### Technical Features
✅ JWT-based authentication
✅ Role-based access control
✅ Input validation and error handling
✅ CORS configuration
✅ Security headers (Helmet)
✅ Database indexing
✅ Code splitting and lazy loading
✅ Environment-based configuration
✅ API rate limiting ready

---

## Project Structure

```
E commerce/
├── client/                      # Frontend - React + Vite
│   ├── src/
│   │   ├── app/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vercel.json
│   ├── .env.example
│   ├── .env.production
│   ├── index.html
│   └── .gitignore
│
├── server/                      # Backend - Express + MongoDB
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── seed/
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   ├── .env.example
│   ├── .env.production
│   └── .gitignore
│
├── DEPLOYMENT_FRONTEND.md       # Frontend deployment guide
├── DEPLOYMENT_BACKEND.md        # Backend deployment guide
└── README.md                    # This file
```

---

## Performance Optimizations

### Frontend
- Code splitting with route-based lazy loading
- Image optimization with loading="lazy"
- Minified production builds
- Tailwind CSS purging unused styles
- Efficient state management with Context API
- Memoization of expensive computations

### Backend
- Database indexing on frequently queried fields
- Pagination for large datasets
- Efficient error handling middleware
- CORS whitelist configuration
- Security headers with Helmet
- Environment-based configuration

---

## Security Best Practices

✅ Password hashing with bcryptjs
✅ JWT token-based authentication
✅ Role-based access control (RBAC)
✅ CORS configuration
✅ Security headers (Helmet)
✅ Input validation
✅ Error handling without exposing sensitive info
✅ Environment variables for secrets
✅ HTTPS recommended for production
✅ SQL injection prevention (using Mongoose)

---

## Troubleshooting

### Frontend Issues

**Issue**: CORS errors when calling API
- **Solution**: Check FRONTEND_URL in backend .env matches your frontend URL
- Update proxy in vite.config.js if needed

**Issue**: Cart not persisting
- **Solution**: Clear browser storage and hard refresh (Ctrl+Shift+R)
- Check browser console for localStorage errors

**Issue**: Blank page on deployment
- **Solution**: Check browser console for errors
- Verify VITE_API_URL environment variable
- Check build output in dist folder

### Backend Issues

**Issue**: MongoDB connection fails
- **Solution**: Verify MONGODB_URI format
- Whitelist your IP in MongoDB Atlas
- Check network connectivity

**Issue**: JWT token invalid
- **Solution**: Ensure JWT_SECRET is consistent
- Check token expiration
- Verify Authorization header format: "Bearer {token}"

**Issue**: Admin routes return 403
- **Solution**: Login with admin account
- Check user role in database
- Verify JWT payload contains role

---

## Scripts

### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend
```bash
npm run dev          # Start with auto-reload
npm start            # Start production server
npm run seed         # Seed database with sample data
```

---

## Production Deployment URLs

**Frontend (Vercel)**: 
```
https://estore.vercel.app
```

**Backend (Render)**:
```
https://ecommerce-api.render.com
```

*(Replace with your actual deployment URLs)*

---

## Demo Credentials

After seeding the database:

**Admin User**:
- Email: `admin@example.com`
- Password: `admin123`

**Regular User**:
- Email: `user@example.com`
- Password: `password123`

---

## Contributing

This is a capstone project. For modifications:

1. Create a new branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Create pull request

---

## License

MIT License - feel free to use for your portfolio

---

## Support & Contact

For issues or questions:
- Check documentation in deployment guides
- Review API documentation above
- Check browser/server console for errors
- Verify environment variables are set correctly

---

## Version History

**v1.0.0** (2024)
- Initial release
- Complete e-commerce functionality
- Admin dashboard
- Order management
- User authentication

---

**Happy coding! 🚀**

This capstone project demonstrates production-ready full-stack development. Use it as a portfolio piece and reference for future projects.
