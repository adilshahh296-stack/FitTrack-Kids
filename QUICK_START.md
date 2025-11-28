# FitTrack Kids - Quick Start

## 🚀 5-Minute Quick Start

### Start Backend (Terminal 1)
```bash
cd backend
npm install              # First time only
cp .env.example .env     # First time only
npm run dev
```

### Start Mobile (Terminal 2)
```bash
cd mobile
npm install              # First time only
npm start
```

### Test in Simulator
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Or scan QR code with Expo Go on phone

---

## 📋 Quick Reference

### Backend Endpoints
```
Register: POST /api/auth/register
Login:    POST /api/auth/login
Kids:     GET/POST/PUT/DELETE /api/kids
Water:    POST /api/health/water
Sleep:    POST /api/health/sleep
Medicine: POST /api/health/medicine
```

### Test Credentials
```
Email:    test@example.com
Password: Test123456
```

### Useful Commands
```bash
# Backend
npm run dev          # Start with auto-reload
npm start            # Production start

# Mobile
npm start            # Start Expo
npm run ios          # iOS Simulator
npm run android      # Android Emulator
npm run web          # Web browser
npm start -- --clear # Clear cache
```

---

## 🎯 Project Files Overview

```
📁 FitTrack Kids
├── 📄 README.md                    (Project overview)
├── 📄 SETUP_GUIDE.md              (Detailed setup instructions)
├── 📁 backend/                     (Node.js/Express API)
│   ├── 📄 API_DOCUMENTATION.md    (API endpoint docs)
│   ├── src/
│   │   ├── server.js              (Express app)
│   │   ├── models/                (Database schemas)
│   │   ├── routes/                (API endpoints)
│   │   └── middleware/            (Authentication)
│   └── package.json
│
└── 📁 mobile/                      (React Native/Expo)
    ├── 📄 MOBILE_DOCUMENTATION.md (App setup & features)
    ├── screens/                   (Screen components)
    ├── utils/                     (API & storage)
    ├── styles/                    (Theme system)
    ├── App.js                     (Navigation)
    └── package.json
```

---

## ✅ What's Included

### Backend
✅ User authentication with JWT
✅ Child profile management
✅ Water intake tracking
✅ Sleep pattern logging
✅ Medicine scheduling
✅ Database models & routes
✅ Error handling
✅ Request validation

### Mobile App
✅ Login & Registration screens
✅ Dashboard with child management
✅ Add water intake form
✅ Add sleep record form
✅ Add medicine schedule form
✅ Charts screen (placeholder)
✅ Profile & Settings screens
✅ Local storage support
✅ Theme system
✅ API integration

---

## 🔧 Configuration

### Backend .env
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fittrack-kids
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Mobile API URL
`mobile/utils/api.js` - Line 3:
```javascript
const API_URL = 'http://localhost:5000/api';
```

---

## 🧪 Testing Flow

1. **Register** new parent account
2. **Login** with credentials
3. **Add child** profile
4. **Log water intake** (250ml, 300ml, 500ml quick buttons)
5. **Log sleep** (bed time, wake time, quality)
6. **Add medicine** schedule
7. **View dashboard** with logged data

---

## 📚 Important Files

| File | Purpose |
|------|---------|
| `backend/src/server.js` | Express server setup |
| `backend/src/config/database.js` | MongoDB connection |
| `backend/src/middleware/auth.js` | JWT authentication |
| `backend/src/models/*.js` | Database schemas |
| `backend/src/routes/*.js` | API endpoints |
| `mobile/App.js` | Navigation structure |
| `mobile/screens/*.js` | UI screens |
| `mobile/utils/api.js` | API calls |
| `mobile/utils/storage.js` | Local storage |
| `mobile/styles/theme.js` | Colors & styling |

---

## 🚨 Troubleshooting

**Backend won't start?**
- MongoDB not running? Start it
- Port 5000 in use? Change PORT in .env
- npm dependencies missing? Run `npm install`

**Mobile app shows white screen?**
- Backend not running? Start backend first
- API URL incorrect? Check `mobile/utils/api.js`
- Dependencies missing? Run `npm install`
- Cache issue? Run `npm start -- --clear`

**Can't login?**
- Check credentials in database
- JWT_SECRET must match in backend .env
- Network connectivity OK?

---

## 🎨 Color Palette

```
Primary Blue:      #3B82F6
Light Blue:        #DBEAFE
Pastel Yellow:     #FEFCE8
Pastel Green:      #DCFCE7
Pastel Pink:       #FCE7F3
Dark Text:         #1F2937
Light Gray:        #D1D5DB
```

---

## 📱 Screen Navigation

```
AuthStack
└── Login/Register

AppStack
├── Dashboard
│   ├── View children
│   ├── Add child
│   └── Quick add (water/sleep/medicine)
├── Charts
│   └── Health visualizations
└── Profile
    ├── User info
    └── Settings
```

---

## 🎯 Next Development Steps

1. ✅ Complete project scaffolding
2. ⏳ Install all dependencies
3. ⏳ Set up MongoDB
4. ⏳ Test authentication flow
5. ⏳ Test health tracking
6. ⏳ Add chart visualizations
7. ⏳ Implement push notifications
8. ⏳ Add photo uploads
9. ⏳ Offline sync feature
10. ⏳ Deploy to production

---

## 📞 Support

See detailed documentation:
- `SETUP_GUIDE.md` - Step-by-step setup
- `backend/API_DOCUMENTATION.md` - Backend API details
- `mobile/MOBILE_DOCUMENTATION.md` - Mobile app details
- `README.md` - Project overview

---

**Ready to build? Start with:**
```bash
cd backend && npm install && npm run dev
# In another terminal:
cd mobile && npm install && npm start
```

**Let's build FitTrack Kids! 🚀👨‍👩‍👧‍👦**
