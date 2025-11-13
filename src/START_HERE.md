# 🚀 TECHZO - Quick Start Guide

## ⚠️ IMPORTANT: Backend Must Be Running First!

The "Failed to fetch" error means the backend server is not running. Follow these steps:

---

## 📋 Step-by-Step Setup

### **STEP 1: Install Backend Dependencies**

Open a terminal in your project folder and run:

```bash
cd backend
npm install
```

Wait for all packages to install (this may take a minute).

---

### **STEP 2: Start the Backend Server**

While still in the `backend` folder, run:

```bash
npm start
```

You should see:
```
🚀 TECHZO Backend Server is running on port 5000
📍 API URL: http://localhost:5000
🏥 Health Check: http://localhost:5000/api/health
```

**✅ Leave this terminal window open!** The backend must keep running.

---

### **STEP 3: Install Frontend Dependencies**

Open a **NEW** terminal window (keep the backend running), navigate to the root folder:

```bash
cd ..
npm install
```

---

### **STEP 4: Start the Frontend**

In the same terminal (root folder), run:

```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

---

### **STEP 5: Open the Application**

1. Open your browser
2. Go to: **http://localhost:5173**
3. You should see a **green "Connected"** notification in the top-right corner

---

## ✅ Verify Everything is Working

### Check Backend Health
Open browser and visit: **http://localhost:5000/api/health**

You should see:
```json
{
  "status": "OK",
  "message": "TECHZO Backend Server is running",
  "timestamp": "2025-..."
}
```

### Check Frontend
- Visit: **http://localhost:5173**
- Top-right corner should show: **"Backend connected successfully"** (green alert)
- If you see a **red alert**, the backend is not running!

---

## 🔐 Login with Demo Accounts

Once both servers are running, click **"Get Started"** and use these credentials:

| Role | Email | Password |
|------|-------|----------|
| 🛒 **Customer** | customer@techzo.com | `password123` |
| 🔧 **Technician** | technician@techzo.com | `password123` |
| 🚚 **Delivery Agent** | delivery@techzo.com | `password123` |
| 👨‍💼 **Admin** | admin@techzo.com | `password123` |

---

## ❌ Troubleshooting

### Problem: "Failed to fetch" or Red Alert

**Solution:**
1. Check if backend is running (you should see the terminal with backend logs)
2. If not, open terminal and run:
   ```bash
   cd backend
   npm start
   ```
3. Wait for the message: "🚀 TECHZO Backend Server is running"
4. Refresh your browser

---

### Problem: Backend won't start

**Error:** `Cannot find module 'express'`

**Solution:**
```bash
cd backend
npm install
npm start
```

---

### Problem: Port 5000 already in use

**Solution 1 - Kill the process:**
- **Windows:** Open Task Manager → Find Node → End Task
- **Mac/Linux:** 
  ```bash
  lsof -ti:5000 | xargs kill -9
  ```

**Solution 2 - Change port:**
Edit `/backend/.env` and change:
```env
PORT=5001
```

Then update `/vite.config.ts` proxy target to `http://localhost:5001`

---

### Problem: Frontend won't start

**Error:** Port 5173 already in use

**Solution:** Vite will automatically use the next available port (5174, 5175, etc.)

---

### Problem: Backend keeps crashing

**Solution:**
1. Delete `node_modules` in backend folder
2. Reinstall:
   ```bash
   cd backend
   rm -rf node_modules package-lock.json
   npm install
   npm start
   ```

---

## 🎯 Testing Features

Once logged in, try these:

### As Customer:
1. ✅ **Add to Cart** - Click on any product → "Add to Cart"
2. ✅ **View Cart** - See cart icon with item count in navbar
3. ✅ **Create Order** - Go to Orders tab → Place order
4. ✅ **Track Order** - View real-time order status
5. ✅ **Request Service** - Go to Service tab → Create request

### As Technician:
1. ✅ **View Jobs** - See assigned service requests
2. ✅ **Accept Job** - Click "Accept" on pending jobs
3. ✅ **Update Status** - Mark jobs as in-progress or completed

### As Delivery Agent:
1. ✅ **View Deliveries** - See assigned delivery tasks
2. ✅ **Update Location** - Update delivery status
3. ✅ **Complete Delivery** - Mark deliveries as completed

### As Admin:
1. ✅ **Dashboard** - View analytics and statistics
2. ✅ **Manage Users** - View all users and their roles
3. ✅ **Manage Orders** - View and update all orders
4. ✅ **View Payments** - Track all payment transactions

---

## 📁 Project Structure

```
TECHZO/
├── backend/                 # Node.js Backend (START THIS FIRST!)
│   ├── server.js           # Main server file
│   ├── routes/             # API endpoints
│   ├── data/               # In-memory database
│   └── middleware/         # Auth & validation
│
├── components/             # React Components
│   ├── customer/          # Customer dashboard
│   ├── technician/        # Technician dashboard
│   ├── delivery/          # Delivery dashboard
│   ├── admin/             # Admin panel
│   └── ui/                # Reusable UI components
│
├── utils/                 # Utilities
│   └── api.ts            # API client
│
├── contexts/             # React Context
│   └── CartContext.tsx   # Shopping cart state
│
└── App.tsx               # Main app component
```

---

## 🎨 Color Scheme

- **Primary Blue:** `#0047FF` (Royal Blue)
- **Background:** `#F8F9FB` (Light Gray)
- **Success:** `#10B981` (Green)
- **Error:** `#EF4444` (Red)
- **Warning:** `#F59E0B` (Orange)

---

## 📞 Need Help?

1. **Backend not responding:** Check terminal for error messages
2. **API errors:** Check browser console (F12)
3. **Database issues:** Backend uses in-memory storage (resets on restart)
4. **Connection issues:** Ensure both frontend and backend are running

---

## ✨ Features Working

✅ Authentication (Login/Register)
✅ Shopping Cart (Add/Remove items)
✅ Product Catalog (View products)
✅ Order Management (Create/Track orders)
✅ Service Requests (Create/Manage)
✅ Delivery Tracking (Real-time updates)
✅ Payment Processing (Simulated UPI)
✅ Admin Dashboard (Analytics)
✅ Multi-role System (4 user types)
✅ Real-time Notifications

---

## 🚀 You're All Set!

Both servers should be running:
- ✅ Backend: http://localhost:5000
- ✅ Frontend: http://localhost:5173

**Happy testing! 🎉**
