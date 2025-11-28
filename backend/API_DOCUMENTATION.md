# FitTrack Kids - Backend API Documentation

## Overview
FitTrack Kids is a full-stack mobile application that helps parents track their child's health, daily habits, medicine schedules, water intake, sleep patterns, and growth metrics.

## Backend Technologies
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Security**: bcryptjs for password hashing

## Getting Started

### Prerequisites
- Node.js v14+ installed
- MongoDB instance running (local or cloud)
- npm or yarn package manager

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your settings:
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

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication (`/api/auth`)

#### Register User
- **POST** `/api/auth/register`
- **Body**:
  ```json
  {
    "email": "parent@example.com",
    "password": "securePassword",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "+1234567890"
  }
  ```
- **Response**: `{ message, userId }`

#### Login User
- **POST** `/api/auth/login`
- **Body**:
  ```json
  {
    "email": "parent@example.com",
    "password": "securePassword"
  }
  ```
- **Response**: `{ message, token, user }`

### Kids (`/api/kids`)
*All endpoints require JWT authentication*

#### Get All Kids
- **GET** `/api/kids`
- **Headers**: `Authorization: Bearer {token}`
- **Response**: Array of kid objects

#### Get Specific Kid
- **GET** `/api/kids/:kidId`
- **Response**: Kid object

#### Add Child
- **POST** `/api/kids`
- **Body**:
  ```json
  {
    "name": "Emma",
    "dateOfBirth": "2020-05-15",
    "gender": "female",
    "height": 110,
    "weight": 25,
    "bloodType": "O+",
    "allergies": "Peanuts"
  }
  ```
- **Response**: `{ message, kid }`

#### Update Child
- **PUT** `/api/kids/:kidId`
- **Body**: Any fields to update
- **Response**: `{ message, kid }`

#### Delete Child
- **DELETE** `/api/kids/:kidId`
- **Response**: `{ message }`

### Water Tracking (`/api/health/water`)
*All endpoints require JWT authentication*

#### Log Water Intake
- **POST** `/api/health/water`
- **Body**:
  ```json
  {
    "kidId": "507f1f77bcf86cd799439011",
    "amount": 250
  }
  ```
- **Response**: `{ message, waterRecord }`

#### Get Water Records
- **GET** `/api/health/water/:kidId`
- **Response**: Array of water records (last 7 days)

#### Delete Water Record
- **DELETE** `/api/health/water/:recordId`
- **Response**: `{ message }`

### Sleep Tracking (`/api/health/sleep`)
*All endpoints require JWT authentication*

#### Log Sleep
- **POST** `/api/health/sleep`
- **Body**:
  ```json
  {
    "kidId": "507f1f77bcf86cd799439011",
    "bedTime": "2024-01-15T21:00:00Z",
    "wakeTime": "2024-01-16T07:30:00Z",
    "quality": "good",
    "notes": "Slept well, no interruptions"
  }
  ```
- **Response**: `{ message, sleepRecord }`

#### Get Sleep Records
- **GET** `/api/health/sleep/:kidId`
- **Response**: Array of sleep records (last 30 days)

#### Update Sleep Record
- **PUT** `/api/health/sleep/:recordId`
- **Response**: `{ message, sleepRecord }`

### Medicine Tracking (`/api/health/medicine`)
*All endpoints require JWT authentication*

#### Add Medicine Schedule
- **POST** `/api/health/medicine`
- **Body**:
  ```json
  {
    "kidId": "507f1f77bcf86cd799439011",
    "medicineName": "Amoxicillin",
    "dose": "250",
    "unit": "mg",
    "frequency": "twice daily",
    "scheduleTime": ["09:00", "17:00"],
    "startDate": "2024-01-15",
    "endDate": "2024-01-25",
    "reason": "Throat infection"
  }
  ```
- **Response**: `{ message, medicine }`

#### Get Medicines
- **GET** `/api/health/medicine/:kidId`
- **Response**: Array of medicines

#### Mark Medicine as Taken
- **PUT** `/api/health/medicine/:medicineId/taken`
- **Response**: `{ message, medicine }`

#### Delete Medicine
- **DELETE** `/api/health/medicine/:medicineId`
- **Response**: `{ message }`

## Database Models

### User
```javascript
{
  email: String (unique),
  password: String (hashed),
  firstName: String,
  lastName: String,
  phoneNumber: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Kid
```javascript
{
  parentId: ObjectId (ref: User),
  name: String,
  dateOfBirth: Date,
  age: Number,
  gender: String,
  height: Number,
  weight: Number,
  image: String,
  bloodType: String,
  allergies: String,
  createdAt: Date,
  updatedAt: Date
}
```

### WaterTracker
```javascript
{
  kidId: ObjectId (ref: Kid),
  parentId: ObjectId (ref: User),
  amount: Number,
  date: Date,
  time: String,
  createdAt: Date,
  updatedAt: Date
}
```

### SleepTracker
```javascript
{
  kidId: ObjectId (ref: Kid),
  parentId: ObjectId (ref: User),
  bedTime: Date,
  wakeTime: Date,
  duration: Number,
  quality: String,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Medicine
```javascript
{
  kidId: ObjectId (ref: Kid),
  parentId: ObjectId (ref: User),
  medicineName: String,
  dose: String,
  unit: String,
  frequency: String,
  scheduleTime: [String],
  startDate: Date,
  endDate: Date,
  reason: String,
  sideEffects: String,
  taken: Boolean,
  lastTakenDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling
All endpoints return appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Server Error

## Testing
To test the API endpoints, you can use tools like:
- Postman
- Insomnia
- Thunder Client VS Code Extension
- cURL

## Next Steps
- Implement email notifications for medicine reminders
- Add chart generation endpoints
- Implement offline sync mechanism
- Add vaccination tracking
- Implement doctor appointments scheduling
