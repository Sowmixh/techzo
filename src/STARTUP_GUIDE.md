# 🚀 TECHZO Frontend Startup Guide

## Quick Start

Your TECHZO frontend is now properly configured and ready to run! Follow these simple steps:

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React & React Router
- Tailwind CSS v4
- Lucide React (icons)
- Recharts (charts)
- Sonner (toast notifications)
- TypeScript

### 2. Start the Development Server

```bash
npm run dev
```

The application will start at **http://localhost:5173**

### 3. Optional: Start Backend Server

If you want to use the real backend instead of mock data:

```bash
# In a separate terminal
npm run backend
```

Or start both frontend and backend together:

```bash
npm run start:all
```

## What Was Fixed

✅ **Added TypeScript Configuration**
- Created `tsconfig.json` and `tsconfig.node.json`
- Proper TypeScript compilation settings for Vite

✅ **Fixed Tailwind CSS Setup**
- Added `@import "tailwindcss"` to globals.css
- Created `postcss.config.js` for Tailwind v4
- Added Tailwind dependencies to package.json

✅ **Fixed Sonner Toast Library**
- Removed Next.js specific imports (next-themes)
- Simplified Toaster component for Vite/React
- Fixed import version in App.tsx

✅ **Added Missing Dependencies**
- lucide-react (icon library)
- recharts (charting library)
- date-fns (date utilities)
- Tailwind CSS packages

## Features Available

### 🎯 Offline Mode
The app automatically falls back to mock data when the backend is unavailable. You'll see a status indicator in the bottom-right corner.

### 👥 Demo Accounts
You can test with these demo accounts (works in offline mode):

**Customer:**
- Email: `john@example.com`
- Password: `password123`

**Technician:**
- Email: `tech@techzo.com`
- Password: `password123`

**Delivery Agent:**
- Email: `delivery@techzo.com`
- Password: `password123`

**Admin:**
- Email: `admin@techzo.com`
- Password: `admin123`

## Project Structure

```
/
├── App.tsx                 # Main app component with routing
├── main.tsx               # Entry point
├── index.html             # HTML template
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── vite.config.ts         # Vite config
├── postcss.config.js      # PostCSS/Tailwind config
├── components/            # React components
│   ├── LandingPage.tsx
│   ├── AuthPage.tsx
│   ├── CustomerDashboard.tsx
│   ├── TechnicianDashboard.tsx
│   ├── DeliveryAgentDashboard.tsx
│   ├── AdminDashboard.tsx
│   └── ui/               # Shadcn UI components
├── contexts/             # React contexts
│   └── CartContext.tsx
├── utils/                # Utilities
│   ├── api.ts           # API utilities
│   ├── mockApi.ts       # Mock API
│   └── mockData.ts      # Mock data
├── styles/
│   └── globals.css      # Global styles
└── backend/             # Node.js backend (optional)
```

## Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically try the next available port.

### Backend Connection Issues
The app will automatically switch to offline mode with mock data if the backend is unavailable.

### Missing Dependencies
Run `npm install` again if you see any import errors.

### TypeScript Errors
Make sure `tsconfig.json` exists and run:
```bash
npm run build
```

## Next Steps

Once the app is running, you can:
1. Explore the landing page at `/`
2. Sign in with demo accounts at `/auth`
3. Test different user roles (customer, technician, delivery, admin)
4. Browse products, create orders, manage services
5. Test the payment simulation with UPI options
6. Check admin analytics and management features

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify all dependencies are installed (`npm install`)
3. Make sure you're using Node.js v16 or higher
4. Clear browser cache and restart the dev server

Enjoy building with TECHZO! 🎉
