# ✅ Testing Offline Mode - Step by Step

## 🎯 Quick Test (30 seconds)

1. **Start the app:**
   ```bash
   npm run dev
   ```

2. **Open browser:**
   - Go to: http://localhost:5173

3. **You should see:**
   - ✅ Landing page loads
   - ✅ Orange notification in top-right: "Offline Mode"
   - ✅ No errors in console (except the "Backend not available" info message)

---

## 🔐 Test Login

1. **Click "Get Started"** button
2. **Login with:**
   - Email: `customer@techzo.com`
   - Password: `password123`
3. **You should see:**
   - ✅ Customer dashboard loads
   - ✅ No "Failed to fetch" errors
   - ✅ Orange "Offline Mode" notification still showing

---

## 🛒 Test Features

### Test Shopping Cart:
1. ✅ Browse products (should show 4 mock products)
2. ✅ Click "Add to Cart" on any product
3. ✅ See cart icon update with item count
4. ✅ Click cart icon to view cart
5. ✅ Remove items from cart

### Test Orders:
1. ✅ Go to "Orders" tab
2. ✅ Should show 1 sample order
3. ✅ Create new order from cart
4. ✅ View order details

### Test Service Requests:
1. ✅ Go to "Service" tab
2. ✅ Create new service request
3. ✅ View service history

---

## 📊 Check Console

Open browser console (F12), you should see:

✅ **Good messages:**
```
Backend not available - using offline mode
📴 Using mock data for: /auth/login
📴 Using mock data for: /products
```

❌ **No error messages:**
- No "Failed to fetch" errors
- No "TypeError" errors
- No red error messages

---

## 🔄 Test Other Roles

### Technician:
1. Logout
2. Login: `technician@techzo.com` / `password123`
3. ✅ Dashboard loads with mock jobs

### Delivery Agent:
1. Logout
2. Login: `delivery@techzo.com` / `password123`
3. ✅ Dashboard loads with deliveries

### Admin:
1. Logout
2. Login: `admin@techzo.com` / `password123`
3. ✅ Admin panel loads with analytics

---

## 🟢 Test Backend Connection (Optional)

1. **Open new terminal**
2. **Start backend:**
   ```bash
   cd backend
   npm install
   npm start
   ```
3. **Refresh browser**
4. **You should see:**
   - ✅ Notification changes to GREEN: "Backend connected"
   - ✅ Console shows: "✅ Backend is online"

---

## ✅ Success Criteria

All of these should work WITHOUT any errors:

- ✅ App loads instantly
- ✅ Orange "Offline Mode" notification shows
- ✅ Login works with demo accounts
- ✅ All dashboards load
- ✅ Products display
- ✅ Cart works
- ✅ Orders can be created
- ✅ Service requests work
- ✅ No "Failed to fetch" errors
- ✅ No TypeErrors in console

---

## 🐛 If You See Errors

### "Health check failed: TypeError: Failed to fetch"
**This should NOT appear anymore!** If you see this:

1. Check browser console for details
2. Make sure you're using the latest code
3. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
4. Restart dev server

### Components not loading
1. Check console for import errors
2. Make sure all files are saved
3. Restart dev server

---

## 📋 Expected Console Output

```
⚠️ Backend not available - using OFFLINE MODE with mock data
Backend not available - using offline mode
📴 Using mock data for: /auth/login
📴 Using mock data for: /products
📴 Using mock data for: /orders
```

This is NORMAL and expected! It means offline mode is working correctly.

---

## 🎉 All Tests Pass?

**Congratulations!** Your app is working perfectly in offline mode!

Now you can:
- ✅ Demo the app to anyone instantly
- ✅ Develop without running backend
- ✅ Test all features with mock data
- ✅ Optionally connect backend for persistence

**No more "Failed to fetch" errors!** 🎊
