# ⚡ TECHZO - QUICKSTART Guide

## 🎯 Start in 30 Seconds!

### **Option 1: Instant Start (Offline Mode - Recommended)**

```bash
npm install
npm run dev
```

**That's it!** 🎉

- Open browser: **http://localhost:5173**
- See orange notification: "Offline Mode"
- Login with: `customer@techzo.com` / `password123`
- **Full app works with mock data!**

---

### **Option 2: Full Backend (For Production Testing)**

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend:**
```bash
npm install
npm run dev
```

- Open browser: **http://localhost:5173**
- See green notification: "Backend connected"
- Login with: `customer@techzo.com` / `password123`
- **Full app with real API and data persistence!**

---

## 🔐 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Customer | customer@techzo.com | password123 |
| Technician | technician@techzo.com | password123 |
| Delivery | delivery@techzo.com | password123 |
| Admin | admin@techzo.com | password123 |

---

## 🎨 What to Test

### As Customer:
1. Browse products
2. Add to cart
3. Place order
4. Track order
5. Request service

### As Technician:
1. View assigned jobs
2. Accept service requests
3. Update job status

### As Delivery Agent:
1. View deliveries
2. Update delivery status
3. Complete deliveries

### As Admin:
1. View dashboard analytics
2. Manage users
3. View all orders
4. Track payments

---

## 🌟 Key Features

✅ Multi-role authentication
✅ Shopping cart with persistence
✅ Order management
✅ Service requests
✅ Delivery tracking
✅ Simulated UPI payments
✅ Admin analytics
✅ Responsive design
✅ **Offline mode with mock data**

---

## 📋 Troubleshooting

### Problem: "Failed to fetch"
**Solution:** This is normal! App will use offline mode automatically.

### Want to use real backend?
```bash
cd backend
npm install
npm start
```
Then refresh browser - will auto-connect!

---

## 📚 More Info

- **START_HERE.md** - Detailed setup guide
- **OFFLINE_MODE.md** - How offline mode works
- **README.md** - Complete documentation

---

## 🚀 You're Ready!

The app is **already working** - just choose your preferred mode and start testing!

**Happy coding! 🎉**
