# TECHZO Frontend Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Getting Started

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory (copy from `.env.example`):

```bash
cp .env.example .env
```

Update the `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start the Backend Server

Open a terminal and navigate to the backend folder:

```bash
cd backend
npm install
npm start
```

The backend will start on `http://localhost:5000`

### 4. Start the Frontend Development Server

Open another terminal in the root directory:

```bash
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy)

## Features Now Working

### ✅ Authentication
- Login with backend credentials
- Register new users
- Session persistence with JWT tokens
- Auto-login on page refresh

### ✅ Cart Management
- Add products to cart
- View cart items count
- Cart persists in localStorage
- Real-time cart updates

### ✅ Product Management
- Fetch products from backend
- Display product images
- Add to cart functionality
- View product details

### ✅ Orders
- Create orders from cart
- Track order status
- View order history
- Real-time order updates

### ✅ Service Requests
- Create service requests
- Track service status
- View service history
- Technician assignment

### ✅ Payment Processing
- Simulated UPI payment gateways
- Payment status tracking
- Multiple payment methods
- Payment history

### ✅ Interactive Elements
- "Learn More" buttons open detailed modals
- "View Plans" shows warranty options
- "Add to Cart" adds products to shopping cart
- "Track Order" shows real-time order status
- "Make Payment" processes transactions

## Demo Accounts

The backend comes with pre-configured demo accounts:

| Role | Email | Password |
|------|-------|----------|
| Customer | customer@techzo.com | any password |
| Technician | technician@techzo.com | any password |
| Delivery Agent | delivery@techzo.com | any password |
| Admin | admin@techzo.com | any password |

## API Integration

The frontend is fully integrated with the backend using:

- **API Utilities** (`/utils/api.ts`) - Centralized API calls
- **Cart Context** (`/contexts/CartContext.tsx`) - Global cart state
- **Authentication** - JWT-based auth with automatic token management
- **Real-time Updates** - Components fetch live data from backend

## Project Structure

```
/
├── components/          # React components
│   ├── customer/       # Customer dashboard components
│   ├── technician/     # Technician dashboard components
│   ├── delivery/       # Delivery agent components
│   ├── admin/          # Admin panel components
│   └── ui/             # Reusable UI components
├── contexts/           # React contexts (Cart, Auth, etc.)
├── utils/              # Utility functions and API calls
├── backend/            # Node.js/Express backend
│   ├── data/          # In-memory database
│   ├── middleware/    # Auth middleware
│   └── routes/        # API routes
└── styles/            # Global styles
```

## Troubleshooting

### Backend Connection Issues

If you see "Backend not available" errors:

1. Make sure the backend server is running on port 5000
2. Check that `.env` has the correct `VITE_API_URL`
3. Verify CORS is enabled in backend (it's enabled by default)

### CORS Errors

If you encounter CORS errors:
- The backend has CORS enabled for all origins in development
- Make sure both frontend and backend are running
- Check browser console for specific error messages

### Port Conflicts

If port 5000 or 5173 is already in use:
- Backend: Change `PORT` in `/backend/.env`
- Frontend: Vite will automatically use next available port

### Authentication Issues

If login doesn't work:
1. Check that backend is running
2. Verify the API URL in frontend `.env`
3. Check browser console for error messages
4. Try clearing localStorage and cookies

## Development Workflow

1. **Start Backend First**: Always start the backend server before the frontend
2. **Check Health**: Visit `http://localhost:5000/api/health` to verify backend is running
3. **Login**: Use demo credentials or create a new account
4. **Test Features**: Try adding to cart, creating orders, etc.
5. **Monitor Console**: Keep browser console open to see API responses

## Next Steps

- Customize the product catalog in `/backend/data/database.js`
- Add more payment gateways
- Implement real database (MongoDB, PostgreSQL)
- Add email notifications
- Deploy to production

## Support

For issues or questions:
1. Check browser console for errors
2. Check backend terminal for API errors
3. Verify both servers are running
4. Review this documentation

---

© 2025 TECHZO. All rights reserved.
