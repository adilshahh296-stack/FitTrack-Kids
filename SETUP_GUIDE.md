# FitTrack Kids - Setup & Installation Guide

## 🎯 Complete Setup Instructions

This guide will help you set up the entire FitTrack Kids project - both backend and mobile app.

## Prerequisites Checklist

Before starting, make sure you have:

- ✅ Node.js v14 or higher (`node --version`)
- ✅ npm v6 or higher (`npm --version`)
- ✅ MongoDB installed locally or access to MongoDB Atlas (cloud)
- ✅ Git installed (`git --version`)
- ✅ Expo CLI (`npm install -g expo-cli`)
- ✅ iOS Simulator (macOS) or Android Emulator installed
- ✅ Code editor (VS Code, WebStorm, etc.)

## Part 1: Backend Setup

### Step 1.1: Install MongoDB

**Option A: Local Installation**
1. Download from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install and start MongoDB
3. Verify: `mongosh` or `mongo` (should connect to local instance)

**Option B: MongoDB Atlas (Cloud)**
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a cluster
4. Get connection string

### Step 1.2: Backend Directory Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### Step 1.3: Configure .env

Edit `backend/.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/fittrack-kids

# For MongoDB Atlas, use:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fittrack-kids?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secure_jwt_secret_key_min_32_characters_123456789
```

### Step 1.4: Start Backend Server

```bash
# From backend directory
npm run dev

# You should see:
# Server running on port 5000
# MongoDB connected successfully
```

✅ Backend is ready when you see no errors

## Part 2: Mobile App Setup

### Step 2.1: Install Expo CLI (Global)

```bash
npm install -g expo-cli
```

### Step 2.2: Mobile Directory Setup

```bash
# Navigate to mobile
cd ../mobile

# Install dependencies
npm install
```

### Step 2.3: Configure API URL (if needed)

Edit `mobile/utils/api.js` and ensure:

```javascript
const API_URL = 'http://localhost:5000/api';
```

For physical device testing, use your machine's IP:
```javascript
const API_URL = 'http://YOUR_IP_ADDRESS:5000/api';
```

### Step 2.4: Start Mobile App

```bash
# From mobile directory
npm start

# Press:
# i - to open iOS Simulator
# a - to open Android Emulator
# w - to open web browser
# or scan QR code with Expo Go app on physical device
```

✅ Mobile app is ready when Expo Metro bundler finishes building

## Part 3: Testing the Full Stack

### Test 1: Backend API Health Check

```bash
# In a new terminal, test the health endpoint
curl http://localhost:5000/api/health

# Expected response:
# {"status":"Server is running"}
```

### Test 2: User Registration

Using Postman or Thunder Client:

```
POST http://localhost:5000/api/auth/register

Body (JSON):
{
  "email": "parent@example.com",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890"
}

Expected: 201 Created with userId
```

### Test 3: User Login

```
POST http://localhost:5000/api/auth/login

Body (JSON):
{
  "email": "parent@example.com",
  "password": "SecurePassword123!"
}

Expected: 200 OK with JWT token
```

### Test 4: Mobile App Flow

1. **Open the app** - You should see login screen
2. **Click "Don't have an account? Register"** - Go to registration
3. **Fill in registration form** - Use test data
4. **Click Register** - Should show success alert
5. **Login** - Use same credentials
6. **See Dashboard** - Should show "No children added yet"
7. **Click "Add Your First Child"** - Go to add child form
8. **Fill and submit** - Child should be added
9. **See Dashboard updated** - Child card should appear

## Part 4: Project Structure Overview

### Backend Structure
```
backend/
├── src/
│   ├── server.js              # Express app setup
│   ├── config/
│   │   └── database.js        # MongoDB connection
│   ├── middleware/
│   │   └── auth.js            # JWT authentication
│   ├── models/
│   │   ├── User.js
│   │   ├── Kid.js
│   │   ├── WaterTracker.js
│   │   ├── SleepTracker.js
│   │   ├── Medicine.js
│   │   └── MealTracker.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── kids.js
│   │   ├── water.js
│   │   ├── sleep.js
│   │   ├── medicine.js
│   │   └── notifications.js
│   └── controllers/            # (To be created)
├── package.json
├── .env.example
└── API_DOCUMENTATION.md
```

### Mobile Structure
```
mobile/
├── screens/
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── DashboardScreen.js
│   ├── AddChildScreen.js
│   ├── AddWaterScreen.js
│   ├── AddSleepScreen.js
│   ├── AddMedicineScreen.js
│   ├── ChartsScreen.js
│   ├── ProfileScreen.js
│   └── SettingsScreen.js
├── components/                 # (To be created)
├── utils/
│   ├── api.js                 # API calls
│   ├── storage.js             # Local storage
│   └── helpers.js             # Helper functions
├── styles/
│   └── theme.js               # Colors and theme
├── App.js
├── app.json
└── package.json
```

## Part 5: Common Commands

### Backend Commands
```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Run tests (when configured)
npm test
```

### Mobile Commands
```bash
# Start Expo development server
npm start

# Run on iOS Simulator
npm run ios

# Run on Android Emulator
npm run android

# Run in web browser
npm run web

# Clear cache and rebuild
npm start -- --clear
```

## Part 6: Debugging

### Backend Debugging

**Check if port 5000 is in use:**
```bash
# macOS/Linux
lsof -i :5000

# Windows
netstat -ano | findstr :5000
```

**Kill process on port 5000:**
```bash
# macOS/Linux
kill -9 PID_NUMBER

# Windows
taskkill /PID PID_NUMBER /F
```

**Database connection issues:**
- Verify MongoDB is running
- Check MONGODB_URI in .env
- Check firewall settings
- For Atlas: whitelist your IP

### Mobile Debugging

**Clear Expo cache:**
```bash
npm start -- --clear
```

**Clear node_modules:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Check API connectivity:**
- Ensure backend is running
- Verify correct API URL in api.js
- Check network connection
- Use Chrome DevTools for web debugging

## Part 7: Development Workflow

### Daily Setup
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Mobile
cd mobile
npm start
```

### Making Changes
1. Edit files in your code editor
2. Backend: Auto-reloads with nodemon
3. Mobile: Hot reload (Ctrl+Shift+R or shake device)
4. Test changes in app

### Adding Features
1. Backend: Add route → Add controller → Add model
2. Mobile: Add screen → Add API call → Add UI
3. Test together

## Part 8: Next Steps

After successful setup:

1. **Explore the code** - Understand the architecture
2. **Make test calls** - Use Postman to test APIs
3. **Test mobile flows** - Register, login, add child
4. **Customize styling** - Update theme colors
5. **Add more features** - Implement charts, notifications
6. **Deploy** - To production when ready

## Part 9: Deployment Considerations

### Backend Deployment (Heroku, AWS, DigitalOcean)
- Update MONGODB_URI for production
- Set NODE_ENV=production
- Use strong JWT_SECRET
- Enable CORS for your frontend domain
- Set up environment variables in hosting platform

### Mobile Deployment
- Build APK for Android: `eas build --platform android`
- Build IPA for iOS: `eas build --platform ios`
- Submit to App Store and Google Play
- Update API URL for production backend

## Troubleshooting Quick Reference

| Issue | Solution |
|-------|----------|
| `Port 5000 in use` | Kill process: `kill -9 PID` |
| `MongoDB not connecting` | Check MongoDB is running, verify URI |
| `npm install fails` | Delete node_modules, try again |
| `Expo won't start` | Clear cache: `npm start -- --clear` |
| `API call fails` | Check backend running, verify URL in api.js |
| `Login not working` | Check JWT_SECRET, ensure DB has users |
| `White screen on mobile` | Check for console errors, restart Expo |

## Support Resources

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [Express.js Guide](https://expressjs.com/en/starter/basic-routing.html)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [React Navigation](https://reactnavigation.org/docs/getting-started/)

---

**You're all set! 🚀 Happy coding!**

If you encounter any issues, check the troubleshooting section or refer to the detailed documentation files.
