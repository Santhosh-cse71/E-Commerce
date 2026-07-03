# Backend Deployment - Render

## MongoDB Atlas Setup

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up or log in
3. Create a new project and cluster
4. Set up database:
   - Click "Create a Database"
   - Select M0 (free tier)
   - Choose region
5. Create database user:
   - Go to Database Access
   - Add New Database User
   - Generate secure password
   - Add to Whitelist: 0.0.0.0/0 (allows all IPs - for development only)
6. Get connection string:
   - Click "Connect" on cluster
   - Select "Connect your application"
   - Copy the connection string
   - Replace <username>, <password>, and database name

## Render Deployment Steps

1. Push code to GitHub
2. Go to https://render.com
3. Sign up/login with GitHub
4. Click "New +" and select "Web Service"
5. Connect to your repository
6. Configure:
   - Name: ecommerce-api
   - Environment: Node
   - Region: Choose closest
   - Branch: main
   - Build Command: npm install
   - Start Command: npm start
7. Set environment variables:
   - NODE_ENV: production
   - PORT: 5000 (Render assigns this)
   - MONGODB_URI: (from MongoDB Atlas)
   - JWT_SECRET: (generate a secure key)
   - FRONTEND_URL: https://estore.vercel.app
8. Create Web Service
9. Wait for deployment (5-10 minutes)

## Getting Your Backend URL

After deployment, your backend URL will be:
- https://ecommerce-api.render.com (example)
- Use this URL in frontend environment variables

## Important Notes

- Free tier on Render spins down after 15 minutes of inactivity
- Upgrade to paid plan for always-on deployment
- Test API endpoints after deployment:
  - GET https://ecommerce-api.render.com/health
  - GET https://ecommerce-api.render.com/api/products

## Seed Database

After deployment, seed the database:
1. Connect to your Render shell
2. Run: npm run seed
3. Or manually create admin user via API

## Troubleshooting

- Check logs in Render dashboard
- Verify environment variables are set
- Test MongoDB connection string
- Ensure CORS is configured correctly
