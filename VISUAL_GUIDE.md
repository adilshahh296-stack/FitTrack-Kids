# 🎨 FitTrack Kids - Visual Project Guide

## Project Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     FitTrack Kids App                           │
│                   (React Native + Expo)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Navigation Stack                                        │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │  AuthStack (Login/Register)                             │  │
│  │          ↓                                               │  │
│  │  AppStack (Bottom Tab Navigation)                       │  │
│  │  ├─ Dashboard (Children, Add Child, Quick Actions)     │  │
│  │  ├─ Charts (Health Visualizations)                      │  │
│  │  └─ Profile (Settings, User Info)                       │  │
│  └──────────────────────────────────────────────────────────┘  │
│                          ↓                                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Utilities Layer                                         │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │  API Client (Axios)  │  Local Storage  │  Helpers       │  │
│  └──────────────────────────────────────────────────────────┘  │
│                          ↓                                      │
└─────────────────────────────────────────────────────────────────┘
           HTTP (Axios)
                ↓
┌─────────────────────────────────────────────────────────────────┐
│              Backend API Server                                 │
│            (Node.js + Express.js)                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Express Middleware                                      │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │  CORS  │  JSON Parser  │  JWT Authentication            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                          ↓                                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  API Routes                                              │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │  /auth    │  /kids  │  /water  │  /sleep  │  /medicine │  │
│  └──────────────────────────────────────────────────────────┘  │
│                          ↓                                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Mongoose Models                                         │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │  User  │  Kid  │  Water  │  Sleep  │  Medicine          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                          ↓                                      │
└─────────────────────────────────────────────────────────────────┘
           MongoDB Driver
                ↓
┌─────────────────────────────────────────────────────────────────┐
│                   MongoDB Database                              │
├─────────────────────────────────────────────────────────────────┤
│  Collections:                                                   │
│  - users        (Parent accounts)                               │
│  - kids         (Child profiles)                                │
│  - watertrackers (Water intake logs)                            │
│  - sleeptrackers (Sleep records)                                │
│  - medicines    (Medicine schedules)                            │
│  - mealtrackers (Meal logs)                                     │
└─────────────────────────────────────────────────────────────────┘
```

---

## User Flow Diagram

```
START
  │
  ├─→ [No Account?] ─→ RegisterScreen ─┐
  │                                    │
  └─→ LoginScreen ←───────────────────┘
         │
         ↓ (Success)
    DashboardScreen
         │
         ├─→ [First Time] ─→ AddChildScreen ─┐
         │                                   │
         └─→ [View Child] ─→ DashboardScreen ←┘
              │
              ├─→ AddWaterScreen ─→ Log Water ─┐
              │                                 │
              ├─→ AddSleepScreen ─→ Log Sleep ─┤
              │                                 │
              ├─→ AddMedicineScreen ─→ Add Medicine
              │                                 │
              ├─→ ChartsScreen ─→ View Charts ─┤
              │                                 │
              └─→ ProfileScreen ─→ Settings ───┘
                     │
                     └─→ Logout ─→ LoginScreen
```

---

## Database Relationships

```
┌─────────────┐
│    User     │
│  (Parent)   │
├─────────────┤
│  _id        │
│  email      │
│  password   │
│  firstName  │
│  lastName   │
│  phone      │
└──────┬──────┘
       │ (One-to-Many)
       │ parentId
       ↓
┌─────────────────────────────┐
│          Kid                │
│      (Child)                │
├─────────────────────────────┤
│  _id                        │
│  parentId ◄───────────────┐ │
│  name                     │ │
│  dateOfBirth              │ │
│  height, weight           │ │
│  bloodType                │ │
│  allergies                │ │
└──────┬──────┬──────────────┘
       │      │ (One-to-Many)
       │      │ kidId
       │      ├──────────────────┬────────────────┬────────────────┐
       │      │                  │                │                │
       │      ↓                  ↓                ↓                ↓
       │  ┌─────────┐      ┌────────┐      ┌─────────┐      ┌──────────┐
       │  │  Water  │      │ Sleep  │      │Medicine │      │  Meal    │
       │  │Tracker  │      │Tracker │      │         │      │ Tracker  │
       │  ├─────────┤      ├────────┤      ├─────────┤      ├──────────┤
       │  │ amount  │      │bedTime │      │  name   │      │mealType  │
       │  │ date    │      │wakeTime│      │  dose   │      │foodItems │
       │  │ time    │      │quality │      │schedule │      │calories  │
       │  │kidId ◄──┤──────│kidId ◄─┤──────│kidId ◄──┤──────│kidId ◄───┤
       │  │parentId │      │parentId│      │parentId │      │parentId  │
       │  └─────────┘      └────────┘      └─────────┘      └──────────┘
       │
       └─(User has many Kids and their tracking data)
```

---

## Component Hierarchy

```
App.js (Navigation Setup)
│
├─ AuthStack (When not logged in)
│  ├─ LoginScreen
│  └─ RegisterScreen
│
└─ AppStack (When logged in)
   │
   ├─ DashboardStack (Bottom Tab)
   │  ├─ DashboardScreen
   │  │  └─ KidCard (map through kids)
   │  │     └─ QuickActionButtons
   │  ├─ AddChildScreen
   │  ├─ AddWaterScreen
   │  ├─ AddSleepScreen
   │  └─ AddMedicineScreen
   │
   ├─ ChartsStack (Bottom Tab)
   │  └─ ChartsScreen
   │     ├─ GrowthChart
   │     ├─ SleepChart
   │     ├─ WaterChart
   │     └─ MedicineChart
   │
   └─ ProfileStack (Bottom Tab)
      ├─ ProfileScreen
      │  └─ UserCard
      │  └─ MenuItems
      └─ SettingsScreen
         ├─ NotificationSettings
         ├─ DisplaySettings
         └─ PrivacySettings
```

---

## Backend Route Structure

```
Express App (server.js)
│
├─ /api/auth (routes/auth.js)
│  ├─ POST /register
│  └─ POST /login
│
├─ /api/kids (routes/kids.js)
│  ├─ GET / (get all)
│  ├─ GET /:kidId (get one)
│  ├─ POST / (create)
│  ├─ PUT /:kidId (update)
│  └─ DELETE /:kidId (delete)
│
├─ /api/health/water (routes/water.js)
│  ├─ POST / (log water)
│  ├─ GET /:kidId (get records)
│  └─ DELETE /:recordId (delete)
│
├─ /api/health/sleep (routes/sleep.js)
│  ├─ POST / (log sleep)
│  ├─ GET /:kidId (get records)
│  └─ PUT /:recordId (update)
│
├─ /api/health/medicine (routes/medicine.js)
│  ├─ POST / (add medicine)
│  ├─ GET /:kidId (get medicines)
│  ├─ PUT /:medicineId/taken (mark taken)
│  └─ DELETE /:medicineId (delete)
│
└─ /api/notifications (routes/notifications.js)
   ├─ GET / (get notifications)
   └─ POST / (send notification)
```

---

## Data Flow - Add Water Example

```
User Action: Parent clicks "250ml" on AddWaterScreen
      │
      ↓
AddWaterScreen.js
  - Validates kidId
  - Calls healthAPI.addWater(kidId, 250)
      │
      ↓
mobile/utils/api.js (healthAPI.addWater)
  - Gets JWT token from Secure Store
  - Makes POST request to http://localhost:5000/api/health/water
  - Headers: { Authorization: Bearer {token}, Content-Type: application/json }
  - Body: { kidId, amount: 250 }
      │
      ↓ (HTTP Network Call)
      │
backend/src/server.js
  - Express receives POST request
  - Middleware: CORS, JSON parser, authenticateToken
      │
      ↓
backend/src/routes/water.js
  - Extracts kidId and amount
  - Gets parentId from req.user.userId
  - Calls WaterTracker.save()
      │
      ↓
MongoDB (WaterTracker Collection)
  - Saves document: { kidId, parentId, amount: 250, date, time }
  - Returns _id and full document
      │
      ↓ (HTTP Response)
      │
backend/src/routes/water.js
  - Returns: { message: "Water intake recorded", waterRecord }
      │
      ↓
mobile/utils/api.js
  - Returns response data to calling function
      │
      ↓
AddWaterScreen.js
  - Shows success alert
  - Navigates back to DashboardScreen
  - Optional: Stores locally with storageAPI.saveWaterLog()
      │
      ↓
User sees success message
```

---

## Authentication Flow

```
User Registration Flow:
─────────────────────

RegisterScreen
  │ (User enters: email, password, firstName, lastName)
  │
  ↓
authAPI.register()
  │ (POST /api/auth/register)
  │
  ↓
backend/routes/auth.js
  │ - Check if user exists
  │ - Hash password with bcryptjs
  │ - Create user in database
  │
  ↓
MongoDB
  │ - Save new User document
  │
  ↓
Response to frontend
  │ - { message: "User registered successfully", userId }
  │
  ↓
Show "Login now" alert
  │
  ↓
Navigate to LoginScreen


User Login Flow:
────────────────

LoginScreen
  │ (User enters: email, password)
  │
  ↓
authAPI.login()
  │ (POST /api/auth/login)
  │
  ↓
backend/routes/auth.js
  │ - Find user by email
  │ - Compare password with bcryptjs
  │ - Generate JWT token
  │
  ↓
JWT Token Created
  │ - Header: { alg: "HS256", typ: "JWT" }
  │ - Payload: { userId, email }
  │ - Signature: HMAC-SHA256(secret)
  │
  ↓
Response to frontend
  │ - { message: "Login successful", token, user }
  │
  ↓
Save token to Secure Store
  │ - SecureStore.setItemAsync('userToken', token)
  │
  ↓
Navigate to AppStack (DashboardScreen)
  │
  ↓
All future requests include:
  │ - Header: Authorization: Bearer {token}
  │
  ↓
Backend verifies token on each request
  │ - JWT middleware validates token
  │ - Extracts userId from token
  │ - Continues if valid, rejects if invalid
```

---

## Color Scheme Visualization

```
┌─────────────────────────────────────────────────────────────┐
│  FitTrack Kids Color Palette                                │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Primary Actions                                            │
│  ████████████████ #3B82F6 (Blue)                            │
│  Used for: Buttons, Headers, Links, Important CTAs         │
│                                                             │
│  Water Tracking                                             │
│  ████████████████ #DBEAFE (Light Blue)                      │
│  Used for: Water cards, Progress indicators                │
│                                                             │
│  Meal Tracking                                              │
│  ████████████████ #FEFCE8 (Pastel Yellow)                   │
│  Used for: Meal cards, Background areas                    │
│                                                             │
│  Health Indicators                                          │
│  ████████████████ #DCFCE7 (Pastel Green)                    │
│  Used for: Success states, Health milestones               │
│                                                             │
│  Sleep Tracking                                             │
│  ████████████████ #FCE7F3 (Pastel Pink)                     │
│  Used for: Sleep cards, Relaxation indicators              │
│                                                             │
│  Text (Dark)                                                │
│  ████████████████ #1F2937 (Near Black)                      │
│  Used for: All body text, Labels                           │
│                                                             │
│  Text (Light)                                               │
│  ████████████████ #D1D5DB (Light Gray)                      │
│  Used for: Subtle text, Borders, Secondary info            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## File Organization Timeline

```
Phase 1: Setup & Structure (✅ Complete)
  ├─ Create directory structure
  ├─ Initialize package.json files
  ├─ Setup .gitignore files
  └─ Create environment templates

Phase 2: Backend Implementation (✅ Complete)
  ├─ Express server setup
  ├─ Database models (6 models)
  ├─ API routes (6 route files)
  ├─ Authentication middleware
  └─ Database configuration

Phase 3: Mobile Implementation (✅ Complete)
  ├─ Navigation setup (Auth + App stacks)
  ├─ Screen components (10 screens)
  ├─ Utility functions (API, Storage, Helpers)
  ├─ Theme system
  └─ Integration with backend

Phase 4: Documentation (✅ Complete)
  ├─ API documentation
  ├─ Mobile documentation
  ├─ Setup guide
  ├─ Quick start guide
  ├─ API examples
  └─ Project summary

Phase 5: Development Ready (✅ Complete)
  ├─ All files created
  ├─ Code organized
  ├─ Documentation complete
  └─ Ready for npm install
```

---

## Quick Reference Icons

```
📱 Mobile App       React Native + Expo
🔌 Backend API      Node.js + Express
🗄️  Database         MongoDB
🔐 Security         JWT + bcryptjs
📚 Documentation    Comprehensive guides
✅ Complete         Ready to develop
⏳ Planned          Future features
```

---

## Project Status Dashboard

```
╔═════════════════════════════════════════════════════╗
║          FitTrack Kids - Status Report              ║
╠═════════════════════════════════════════════════════╣
║                                                     ║
║  Backend API            ████████████ 100% ✅       ║
║  Mobile App             ████████████ 100% ✅       ║
║  Database Models        ████████████ 100% ✅       ║
║  Authentication         ████████████ 100% ✅       ║
║  Documentation          ████████████ 100% ✅       ║
║  Project Setup          ████████████ 100% ✅       ║
║                                                     ║
║  Charts & Analytics     ░░░░░░░░░░░░   0% ⏳       ║
║  Push Notifications     ░░░░░░░░░░░░   0% ⏳       ║
║  Photo Uploads          ░░░░░░░░░░░░   0% ⏳       ║
║  Offline Sync           ░░░░░░░░░░░░   0% ⏳       ║
║                                                     ║
╠═════════════════════════════════════════════════════╣
║  Overall Status: DEVELOPMENT READY ✅              ║
║  Total Files: 39 | Code: ~7,000 lines             ║
║  Last Updated: January 2024                        ║
╚═════════════════════════════════════════════════════╝
```

---

**Ready to get started? Begin with SETUP_GUIDE.md! 🚀**
