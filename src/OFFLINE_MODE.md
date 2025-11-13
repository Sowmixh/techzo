# 🌐 TECHZO Offline Mode

## ✨ Good News!

**Your app now works WITHOUT the backend server!**

The app automatically detects if the backend is unavailable and switches to **OFFLINE MODE** with mock data.

---

## 🎯 What This Means

### ✅ **App Works Immediately**
- No need to start the backend server
- No "Failed to fetch" errors
- Fully functional with realistic mock data

### 🔄 **Automatic Fallback**
- Tries to connect to backend first
- Falls back to mock data if backend is unavailable
- Seamlessly switches between modes

### 📊 **Mock Data Included**
- 4 demo users (customer, technician, delivery, admin)
- 4 products (refrigerator, washing machine, AC, microwave)
- Sample orders and service requests
- Realistic timestamps and data

---

## 🚀 How It Works

### When You Open the App:

1. **Checking** (Blue notification)
   - App tries to connect to backend
   - Timeout: 2 seconds

2. **Backend Available** (Green notification)
   - Connected to real backend at `localhost:5000`
   - Using actual API and database
   - Full functionality with persistent data

3. **Backend Unavailable** (Orange notification)
   - Running in OFFLINE MODE
   - Using mock data from memory
   - All features work, data resets on refresh

---

## 📴 Offline Mode Features

### What Works in Offline Mode:

✅ **Authentication**
- Login with demo accounts
- Register new users (in-memory only)
- Token-based sessions

✅ **Product Catalog**
- Browse all products
- View product details
- Search and filter

✅ **Shopping Cart**
- Add/remove items
- Update quantities
- View cart total

✅ **Orders**
- Create new orders
- View order history
- Track order status

✅ **Service Requests**
- Create service requests
- View service history
- Update status

✅ **Payments**
- Simulate UPI payments
- Process transactions
- View payment history

✅ **All Dashboards**
- Customer dashboard
- Technician dashboard
- Delivery agent dashboard
- Admin dashboard

### What Doesn't Work:

❌ **Data Persistence**
- Data resets on page refresh
- No database storage
- Changes are temporary

❌ **Real Payments**
- No actual transactions
- Simulated only

❌ **Email Notifications**
- No email sending
- Mock notifications

---

## 🎮 Demo Accounts (Offline Mode)

All work without backend!

| Role | Email | Password |
|------|-------|----------|
| 🛒 Customer | customer@techzo.com | password123 |
| 🔧 Technician | technician@techzo.com | password123 |
| 🚚 Delivery | delivery@techzo.com | password123 |
| 👨‍💼 Admin | admin@techzo.com | password123 |

---

## 🔄 Switching to Online Mode

Want to use the real backend? Follow these steps:

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Start Backend Server
```bash
npm start
```

You should see:
```
🚀 TECHZO Backend Server is running on port 5000
```

### Step 3: Refresh Your Browser

The app will automatically detect the backend and switch to **ONLINE MODE**!

You'll see a **green notification**: "Backend connected successfully"

---

## 🔍 How to Tell Which Mode You're In

### Online Mode (Green)
- ✅ Backend connected
- ✅ Data persists across refreshes
- ✅ Real database operations
- ✅ Backend logs visible in terminal

### Offline Mode (Orange)
- 📴 Using mock data
- 📴 Data resets on refresh
- 📴 In-memory storage only
- 📴 Console shows: "Using mock data for: ..."

---

## 🛠️ Technical Details

### Mock Data Location
- `/utils/mockData.ts` - Mock database
- `/utils/mockApi.ts` - Mock API endpoints

### Auto-Detection
- Checks backend every 30 seconds
- 2-second timeout per check
- Automatic failover to mock data

### Console Messages

**Online Mode:**
```
✅ Backend is online
```

**Offline Mode:**
```
⚠️ Backend not available - using OFFLINE MODE with mock data
📴 Using mock data for: /auth/login
```

---

## 💡 Tips

### Development Workflow

**Option 1: Quick Testing (Offline)**
```bash
npm run dev
# App works immediately with mock data
```

**Option 2: Full Testing (Online)**
```bash
# Terminal 1
cd backend
npm start

# Terminal 2
npm run dev
```

### Production Deployment

For production, you'll want:
1. Real backend server (Node.js on cloud)
2. Real database (MongoDB, PostgreSQL, etc.)
3. Environment variables configured
4. Backend URL in `.env` file

---

## 📦 Mock Data Structure

### Products (4 items)
```javascript
{
  id: 'prod-1',
  name: 'Smart Refrigerator Pro',
  price: 89999,
  category: 'Refrigerator',
  inStock: true
}
```

### Users (4 accounts)
```javascript
{
  id: '1',
  email: 'customer@techzo.com',
  name: 'John Customer',
  role: 'customer'
}
```

### Orders (1 sample)
```javascript
{
  id: 'order-1',
  status: 'processing',
  totalAmount: 89999,
  items: [...]
}
```

---

## ❓ FAQ

**Q: Will my changes be saved in offline mode?**
A: No, data resets when you refresh the page. Use online mode for persistence.

**Q: Can I add new products in offline mode?**
A: Yes, but they'll only exist in memory until refresh.

**Q: How do I know if backend is connected?**
A: Check the notification in the top-right corner. Green = Online, Orange = Offline.

**Q: Can I use real payment gateways in offline mode?**
A: No, all payments are simulated. Real payments require the backend.

**Q: Is offline mode secure?**
A: It's for demo/testing only. Don't use for real users or sensitive data.

---

## 🎯 Summary

✨ **App works immediately** without any setup
📴 **Offline mode** with full mock data
🔄 **Automatic detection** and failover
🚀 **Optional backend** for production features

**You can start testing RIGHT NOW!**

Just run `npm run dev` and open http://localhost:5173

Happy testing! 🎉
