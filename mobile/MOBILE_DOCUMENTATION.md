# FitTrack Kids - Mobile App Documentation

## Overview
FitTrack Kids is a React Native + Expo mobile application for iOS and Android that enables parents to track their children's health metrics, medicine schedules, sleep patterns, and water intake.

## Technologies
- **Framework**: React Native with Expo
- **Navigation**: React Navigation
- **Styling**: StyleSheet with custom theme
- **HTTP Client**: Axios
- **Local Storage**: AsyncStorage
- **Secure Storage**: Expo Secure Store
- **Notifications**: Expo Notifications
- **Authentication**: JWT tokens

## Project Structure

```
mobile/
├── App.js                 # Main app entry point with navigation setup
├── screens/              # Screen components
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
├── components/           # Reusable components (to be created)
├── utils/               # Utility functions
│   ├── api.js          # API calls
│   ├── storage.js      # Local storage operations
│   └── helpers.js      # Helper functions
├── hooks/              # Custom React hooks (to be created)
├── styles/             # Styling
│   └── theme.js        # Color scheme and styling constants
└── package.json
```

## Getting Started

### Prerequisites
- Node.js v14+ installed
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (macOS) or Android Emulator
- Expo Go app on physical device (optional)

### Installation

1. Navigate to the mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Start the Expo development server:
```bash
npm start
```

4. Run on specific platform:
```bash
npm run ios      # iOS Simulator
npm run android  # Android Emulator
npm run web      # Web Browser
```

## Screen Overview

### Authentication Screens
- **LoginScreen**: User login with email/password
- **RegisterScreen**: New account creation

### Main App Screens
- **DashboardScreen**: Overview of children and quick health actions
- **AddChildScreen**: Add a new child with health profile
- **AddWaterScreen**: Log water intake with quick add buttons
- **AddSleepScreen**: Record sleep with bed/wake times and quality
- **AddMedicineScreen**: Add medicine schedules
- **ChartsScreen**: View health charts and statistics
- **ProfileScreen**: User profile management
- **SettingsScreen**: App settings and preferences

## Navigation Structure

```
AuthStack (when not logged in)
├── LoginScreen
└── RegisterScreen

AppStack (when logged in)
├── DashboardStack
│   ├── DashboardMain
│   ├── AddChild
│   ├── AddWater
│   ├── AddSleep
│   └── AddMedicine
├── ChartsStack
│   └── ChartsMain
└── ProfileStack
    ├── ProfileMain
    └── Settings
```

## Theme & Styling

The app uses a soft, baby-friendly color palette:

```javascript
Colors:
- Primary Blue: #3B82F6
- Light Blue: #DBEAFE
- Pastel Yellow: #FEFCE8
- Pastel Green: #DCFCE7
- Pastel Pink: #FCE7F3

Spacing Units:
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px

Border Radius:
- sm: 8px
- md: 12px
- lg: 16px
- full: 9999px
```

## API Integration

### Authentication
```javascript
import { authAPI } from './utils/api';

// Register
await authAPI.register(email, password, firstName, lastName);

// Login
await authAPI.login(email, password);

// Logout
await authAPI.logout();
```

### Kids Management
```javascript
import { kidsAPI } from './utils/api';

// Get all kids
const kids = await kidsAPI.getAll();

// Add new kid
await kidsAPI.create(kidData);

// Update kid
await kidsAPI.update(kidId, kidData);

// Delete kid
await kidsAPI.delete(kidId);
```

### Health Tracking
```javascript
import { healthAPI } from './utils/api';

// Water
await healthAPI.addWater(kidId, amount);
const waterRecords = await healthAPI.getWaterRecords(kidId);

// Sleep
await healthAPI.addSleep(sleepData);
const sleepRecords = await healthAPI.getSleepRecords(kidId);

// Medicine
await healthAPI.addMedicine(medicineData);
const medicines = await healthAPI.getMedicines(kidId);
await healthAPI.markMedicineTaken(medicineId);
```

## Local Storage

The app stores data locally for offline access:

```javascript
import { storageAPI } from './utils/storage';

// Save and retrieve kids
await storageAPI.saveKids(kids);
const kids = await storageAPI.getKids();

// Water logs
await storageAPI.saveWaterLog(log);
const logs = await storageAPI.getWaterLogs();

// Sleep logs
await storageAPI.saveSleepLog(log);
const logs = await storageAPI.getSleepLogs();

// Medicines
await storageAPI.saveMedicines(medicines);
const medicines = await storageAPI.getMedicines();
```

## Helper Functions

```javascript
import { 
  calculateAge,
  formatDate,
  formatTime,
  calculateSleepDuration,
  getTodayDate,
  isToday,
  getWaterGoal
} from './utils/helpers';

// Calculate child's age
const age = calculateAge('2020-05-15');

// Format dates and times
const formatted = formatDate(new Date()); // "Jan 15, 2024"
const time = formatTime(new Date());      // "09:30 AM"

// Calculate sleep duration
const { hours, minutes } = calculateSleepDuration(bedTime, wakeTime);

// Water goal based on age
const goal = getWaterGoal(8); // 2000ml
```

## Features to Implement

### Phase 1 (Current)
- ✅ Authentication (Login/Register)
- ✅ Child profiles management
- ✅ Water intake logging
- ✅ Sleep tracking
- ✅ Medicine scheduling
- ✅ Basic UI with theme

### Phase 2 (Next)
- ⏳ Health charts and visualizations
- ⏳ Push notifications for reminders
- ⏳ Offline sync mechanism
- ⏳ Photo upload for child profiles
- ⏳ Vaccination tracking

### Phase 3 (Future)
- ⏳ Doctor appointments
- ⏳ Health reports export
- ⏳ Multi-parent support
- ⏳ Growth percentile tracking
- ⏳ Medical history

## Best Practices

1. **Authentication**: Always get fresh token before API calls
2. **Error Handling**: Use try-catch and show user-friendly alerts
3. **Loading States**: Disable inputs during API calls
4. **Local First**: Save to local storage first, then sync
5. **Data Validation**: Validate inputs before submission
6. **Accessibility**: Use appropriate font sizes and colors for readability

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 19000 (Expo)
lsof -ti:19000 | xargs kill -9
```

### Cache Issues
```bash
# Clear Expo cache
expo start --clear

# Clear npm cache
npm cache clean --force
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## References
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)

## Support
For issues and feature requests, please contact the development team.
