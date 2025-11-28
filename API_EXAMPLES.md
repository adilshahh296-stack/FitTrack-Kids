# FitTrack Kids - Example API Requests

## How to Use This File

Use these examples with API testing tools like:
- **Postman** - [Download](https://www.postman.com/downloads/)
- **Thunder Client** - VS Code Extension
- **Insomnia** - [Download](https://insomnia.rest/)
- **cURL** - Command line (included in most systems)

## Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication Endpoints

### 1. Register New Parent

**POST** `/auth/register`

```json
{
  "email": "john@example.com",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1-555-0123"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "userId": "507f1f77bcf86cd799439011"
}
```

---

### 2. Login

**POST** `/auth/login`

```json
{
  "email": "john@example.com",
  "password": "SecurePassword123!"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Save this token!** Use it in `Authorization: Bearer {token}` header for other requests.

---

## 👨‍👩‍👧 Kids Management Endpoints

### 3. Add Child

**POST** `/kids`

**Headers:**
```
Authorization: Bearer {token_from_login}
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Emma",
  "dateOfBirth": "2020-05-15",
  "gender": "female",
  "height": 110,
  "weight": 25,
  "bloodType": "O+",
  "allergies": "Peanuts, Shellfish"
}
```

**Response:**
```json
{
  "message": "Kid added successfully",
  "kid": {
    "_id": "507f1f77bcf86cd799439012",
    "parentId": "507f1f77bcf86cd799439011",
    "name": "Emma",
    "dateOfBirth": "2020-05-15T00:00:00.000Z",
    "gender": "female",
    "height": 110,
    "weight": 25,
    "bloodType": "O+",
    "allergies": "Peanuts, Shellfish",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 4. Get All Children

**GET** `/kids`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "parentId": "507f1f77bcf86cd799439011",
    "name": "Emma",
    "dateOfBirth": "2020-05-15T00:00:00.000Z",
    "gender": "female",
    "height": 110,
    "weight": 25,
    "bloodType": "O+",
    "allergies": "Peanuts, Shellfish"
  },
  {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Liam",
    "dateOfBirth": "2022-08-22T00:00:00.000Z",
    "gender": "male",
    "height": 95,
    "weight": 18
  }
]
```

---

### 5. Update Child

**PUT** `/kids/{childId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Body:** (send only fields to update)
```json
{
  "height": 112,
  "weight": 26
}
```

---

### 6. Delete Child

**DELETE** `/kids/{childId}`

**Headers:**
```
Authorization: Bearer {token}
```

---

## 💧 Water Tracking Endpoints

### 7. Log Water Intake

**POST** `/health/water`

**Headers:**
```
Authorization: Bearer {token}
```

**Body:**
```json
{
  "kidId": "507f1f77bcf86cd799439012",
  "amount": 250
}
```

**Response:**
```json
{
  "message": "Water intake recorded",
  "waterRecord": {
    "_id": "507f1f77bcf86cd799439014",
    "kidId": "507f1f77bcf86cd799439012",
    "parentId": "507f1f77bcf86cd799439011",
    "amount": 250,
    "date": "2024-01-15T14:30:00.000Z",
    "time": "14:30"
  }
}
```

---

### 8. Get Water Records (Last 7 Days)

**GET** `/health/water/{childId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439014",
    "kidId": "507f1f77bcf86cd799439012",
    "amount": 250,
    "date": "2024-01-15T14:30:00.000Z",
    "time": "14:30"
  },
  {
    "_id": "507f1f77bcf86cd799439015",
    "kidId": "507f1f77bcf86cd799439012",
    "amount": 300,
    "date": "2024-01-15T11:15:00.000Z",
    "time": "11:15"
  }
]
```

---

## 😴 Sleep Tracking Endpoints

### 9. Log Sleep

**POST** `/health/sleep`

**Headers:**
```
Authorization: Bearer {token}
```

**Body:**
```json
{
  "kidId": "507f1f77bcf86cd799439012",
  "bedTime": "2024-01-14T21:00:00Z",
  "wakeTime": "2024-01-15T07:30:00Z",
  "quality": "good",
  "notes": "Slept well, no disturbances"
}
```

**Response:**
```json
{
  "message": "Sleep record added",
  "sleepRecord": {
    "_id": "507f1f77bcf86cd799439016",
    "kidId": "507f1f77bcf86cd799439012",
    "parentId": "507f1f77bcf86cd799439011",
    "bedTime": "2024-01-14T21:00:00.000Z",
    "wakeTime": "2024-01-15T07:30:00.000Z",
    "duration": 630,
    "quality": "good",
    "notes": "Slept well, no disturbances"
  }
}
```

---

### 10. Get Sleep Records (Last 30 Days)

**GET** `/health/sleep/{childId}`

**Headers:**
```
Authorization: Bearer {token}
```

---

## 💊 Medicine Tracking Endpoints

### 11. Add Medicine Schedule

**POST** `/health/medicine`

**Headers:**
```
Authorization: Bearer {token}
```

**Body:**
```json
{
  "kidId": "507f1f77bcf86cd799439012",
  "medicineName": "Amoxicillin",
  "dose": "250",
  "unit": "mg",
  "frequency": "twice daily",
  "scheduleTime": ["09:00", "17:00"],
  "startDate": "2024-01-15",
  "endDate": "2024-01-25",
  "reason": "Throat infection",
  "sideEffects": "May cause mild stomach upset"
}
```

**Response:**
```json
{
  "message": "Medicine schedule added",
  "medicine": {
    "_id": "507f1f77bcf86cd799439017",
    "kidId": "507f1f77bcf86cd799439012",
    "parentId": "507f1f77bcf86cd799439011",
    "medicineName": "Amoxicillin",
    "dose": "250",
    "unit": "mg",
    "frequency": "twice daily",
    "scheduleTime": ["09:00", "17:00"],
    "startDate": "2024-01-15T00:00:00.000Z",
    "endDate": "2024-01-25T00:00:00.000Z",
    "reason": "Throat infection",
    "taken": false,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 12. Get Medicines for Child

**GET** `/health/medicine/{childId}`

**Headers:**
```
Authorization: Bearer {token}
```

---

### 13. Mark Medicine as Taken

**PUT** `/health/medicine/{medicineId}/taken`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "message": "Medicine marked as taken",
  "medicine": {
    "_id": "507f1f77bcf86cd799439017",
    "taken": true,
    "lastTakenDate": "2024-01-15T09:00:00.000Z"
  }
}
```

---

## 🧪 cURL Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePassword123!",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "+1-555-0123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePassword123!"
  }'
```

### Add Child (replace TOKEN with actual token)
```bash
curl -X POST http://localhost:5000/api/kids \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Emma",
    "dateOfBirth": "2020-05-15",
    "gender": "female",
    "height": 110,
    "weight": 25
  }'
```

### Log Water Intake
```bash
curl -X POST http://localhost:5000/api/health/water \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "kidId": "CHILD_ID",
    "amount": 250
  }'
```

---

## 📋 Test Data Scenarios

### Scenario 1: New Parent with One Child

1. **Register**
   - Email: parent1@example.com
   - Password: TestPass123!
   - Name: Jane Smith

2. **Login** and save token

3. **Add Child**
   - Name: Sophie
   - DOB: 2021-03-10
   - Gender: female

4. **Log Activities for Sophie**
   - Water: 200ml, 300ml, 250ml
   - Sleep: 21:00 to 07:30, quality: good
   - Medicine: Vitamins daily

### Scenario 2: Parent with Multiple Children

1. **Register**
   - Email: parent2@example.com
   - Name: Mike Johnson

2. **Add Children**
   - Child 1: Oliver (boy, 2019-06-20)
   - Child 2: Ava (girl, 2021-11-05)
   - Child 3: Noah (boy, 2023-02-14)

3. **Track for Each Child**
   - Different water amounts
   - Different sleep times
   - Different medicines

---

## ⚠️ Important Notes

1. **Always include Authorization header** for protected endpoints
2. **Token format**: `Bearer {token}` (include the word "Bearer")
3. **Date format**: ISO 8601 (YYYY-MM-DD or YYYY-MM-DDTHH:MM:SSZ)
4. **Kid ID required**: Use `_id` from Add Child response
5. **Content-Type**: Always set to `application/json`
6. **Error responses** include `message` field with details

---

## Testing Checklist

- [ ] Register new account
- [ ] Login and get token
- [ ] Add a child
- [ ] Get all children
- [ ] Update child info
- [ ] Log water intake
- [ ] Get water records
- [ ] Log sleep
- [ ] Get sleep records
- [ ] Add medicine
- [ ] Get medicines
- [ ] Mark medicine taken
- [ ] Delete child
- [ ] Login again with same credentials

---

**Happy testing! 🧪**
