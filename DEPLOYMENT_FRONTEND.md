# Frontend Deployment - Vercel / Netlify

## Environment Variables for Frontend (.env.production)
```
VITE_API_URL=https://ecommerce-api.render.com
VITE_APP_NAME=EStore
```

## Vercel Deployment Steps

1. Push code to GitHub
2. Go to https://vercel.com/new
3. Import the frontend repository
4. Configure project:
   - Framework: Vite
   - Root Directory: client
   - Build Command: npm run build
   - Output Directory: dist
5. Set environment variables:
   - VITE_API_URL: (your backend URL from Render)
6. Deploy

## Netlify Deployment Steps (Alternative)

1. Push code to GitHub
2. Go to https://app.netlify.com/signup
3. Click "Connect with Git"
4. Select repository
5. Configure build settings:
   - Build command: npm run build
   - Publish directory: dist
   - Base directory: client
6. Set environment variables in Netlify dashboard
7. Deploy

## Handling SPA Routing

For client-side routing to work properly, you need to configure redirects.

### Vercel Configuration (vercel.json)
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Netlify Configuration (netlify.toml in root)
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```
