# FitTrack Kids - Full Stack Mobile App

A comprehensive React Native + Expo mobile application with Node.js/Express backend for parents to track their children's health, wellness, and daily habits.

## 📱 Project Overview

FitTrack Kids is a full-stack solution that helps parents:
- Manage multiple children profiles
- Track daily water intake
- Monitor sleep patterns and quality
- Schedule and track medicine intake
- View health growth charts and statistics
- Receive push notifications for reminders
- Store data offline and sync when online

## 🏗️ Project Structure

```
FitTrack Kids/
├── backend/              # Node.js/Express API server
│   ├── src/
│   │   ├── server.js
│   │   ├── config/       # Database config
│   │   ├── models/       # MongoDB schemas
│   │   ├── routes/       # API endpoints
│   │   ├── middleware/   # Authentication
│   │   └── controllers/  # Request handlers
│   ├── package.json
│   ├── .env.example
│   └── API_DOCUMENTATION.md
│
└── mobile/               # React Native/Expo app
    ├── screens/          # Screen components
    ├── components/       # Reusable UI components
    ├── utils/           # API & storage utilities
    ├── styles/          # Theme & styling
    ├── hooks/           # Custom React hooks
    ├── App.js          # Main entry point
    ├── app.json        # Expo config
    ├── package.json
    └── MOBILE_DOCUMENTATION.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js v14+ and npm
- MongoDB (local or cloud)
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator or Android Emulator (or physical device)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fittrack-kids
JWT_SECRET=your_secure_secret_key_here
NODE_ENV=development
```

5. Start the server:
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

### Mobile App Setup

1. Navigate to mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Start Expo development server:
```bash
npm start
```

4. Choose your platform:
```bash
npm run ios      # iOS Simulator
npm run android  # Android Emulator
npm run web      # Web Browser
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new parent account
- `POST /api/auth/login` - Login parent account

### Kids Management
- `GET /api/kids` - Get all children
- `POST /api/kids` - Add new child
- `PUT /api/kids/:kidId` - Update child info
- `DELETE /api/kids/:kidId` - Delete child

### Health Tracking
- `POST /api/health/water` - Log water intake
- `GET /api/health/water/:kidId` - Get water records
- `POST /api/health/sleep` - Log sleep
- `GET /api/health/sleep/:kidId` - Get sleep records
- `POST /api/health/medicine` - Add medicine
- `GET /api/health/medicine/:kidId` - Get medicines
- `PUT /api/health/medicine/:medicineId/taken` - Mark medicine taken

For detailed API documentation, see [Backend API Documentation](./backend/API_DOCUMENTATION.md)

## 🎨 UI/UX Features

### Color Scheme
- **Primary**: Soft Blue (#3B82F6)
- **Light Blue**: #DBEAFE
- **Pastel Yellow**: #FEFCE8
- **Pastel Green**: #DCFCE7
- **Pastel Pink**: #FCE7F3

### Key Components
- Rounded card containers
- Large touch targets for easy parent use
- Soft pastel colors for child-friendly interface
- Intuitive navigation with bottom tab bars
- Quick action buttons for common tasks

## ✨ Features

### Phase 1 (Complete)
✅ User authentication (register/login)
✅ Child profile management
✅ Water intake tracking
✅ Sleep pattern logging
✅ Medicine scheduling
✅ Local storage with AsyncStorage
✅ Secure token storage
✅ Theme system with soft colors

### Phase 2 (Planned)
⏳ Health charts and visualizations
⏳ Push notifications
⏳ Photo uploads for child profiles
⏳ Offline sync mechanism
⏳ Vaccination tracking

### Phase 3 (Future)
⏳ Doctor appointments
⏳ Health reports export
⏳ Multi-parent support
⏳ Meal tracking
⏳ Growth percentile calculations

## 🔐 Security

- JWT token-based authentication
- Secure password hashing with bcryptjs
- Protected API endpoints with middleware
- Secure token storage in device secure store
- Environment variables for sensitive data

## 🗄️ Database Models

### User
- Email (unique)
- Password (hashed)
- First Name, Last Name
- Phone Number
- Timestamps

### Kid
- Parent ID (reference)
- Name, DOB, Age
- Gender, Height, Weight
- Blood Type, Allergies
- Profile Photo

### Water Tracker
- Kid ID, Parent ID
- Amount (ml), Date, Time

### Sleep Tracker
- Kid ID, Parent ID
- Bed Time, Wake Time
- Duration, Quality, Notes

### Medicine
- Kid ID, Parent ID
- Medicine Name, Dose, Unit
- Frequency, Schedule Times
- Start Date, End Date, Reason

## 📱 App Navigation

```
Root Navigator
├── AuthStack (Login/Register)
└── AppStack
    ├── DashboardStack
    │   └── Dashboard, Add Child, Add Health Records
    ├── ChartsStack
    │   └── Health Charts & Statistics
    └── ProfileStack
        └── User Profile & Settings
```

## 🛠️ Technologies

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication
- bcryptjs Password Hashing
- Axios for API calls
- dotenv for configuration

### Frontend
- React Native
- Expo
- React Navigation
- AsyncStorage for local persistence
- Expo Secure Store for sensitive data
- Axios for HTTP requests
- React Native SVG Charts (future)

## 📖 Documentation

- [Backend API Documentation](./backend/API_DOCUMENTATION.md)
- [Mobile App Documentation](./mobile/MOBILE_DOCUMENTATION.md)

## 🐛 Troubleshooting

### Backend Issues
- Ensure MongoDB is running
- Check PORT 5000 is not in use
- Verify .env variables are set correctly
- Run `npm install` if dependencies missing

### Mobile Issues
- Clear Expo cache: `expo start --clear`
- Clear node_modules: `rm -rf node_modules && npm install`
- Check backend API URL in mobile app matches your setup
- Ensure backend is running before testing mobile

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fittrack-kids
JWT_SECRET=your_super_secret_jwt_key
NODE_ENV=development
```

### Mobile
No .env needed - API URL is in `mobile/utils/api.js`

## 🤝 Contributing

Feel free to fork, create feature branches, and submit pull requests.

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 📞 Support

For issues or feature requests, please create an issue in the repository.

## 🎯 Next Steps

1. **Set up MongoDB** - Local or Atlas
2. **Configure backend .env** - Database and JWT settings
3. **Start backend server** - `npm run dev`
4. **Install mobile dependencies** - `npm install`
5. **Start Expo app** - `npm start`
6. **Test authentication flow** - Register and login
7. **Add a child profile** - Test child management
8. **Log health data** - Test water, sleep, medicine
9. **Implement charts** - Victory Native integration
10. **Add push notifications** - Expo Notifications

---

**Built with ❤️ for parents who care about their kids' health**
