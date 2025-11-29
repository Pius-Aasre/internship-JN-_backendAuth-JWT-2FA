# API Request Examples

## Using curl (Command Line)

### 1. Health Check
```bash
curl http://localhost:3000/health
```

### 2. Register a New User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"johndoe\",\"email\":\"john@example.com\",\"password\":\"Password123!\"}"
```

### 3. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"john@example.com\",\"password\":\"Password123!\"}"
```

**Response will include a token:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com"
    }
  }
}
```

### 4. Get User Profile (Protected Route)
Replace `YOUR_TOKEN_HERE` with the actual token from login response:
```bash
curl -X GET http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. Logout
```bash
curl -X POST http://localhost:3000/api/auth/logout
```

---

## Using PowerShell (Windows)

### 1. Health Check
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/health" -Method Get
```

### 2. Register a New User
```powershell
$body = @{
    username = "johndoe"
    email = "john@example.com"
    password = "Password123!"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" -Method Post -Body $body -ContentType "application/json"
```

### 3. Login
```powershell
$body = @{
    email = "john@example.com"
    password = "Password123!"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" -Method Post -Body $body -ContentType "application/json"
$token = $response.data.token
Write-Host "Token: $token"
```

### 4. Get User Profile (Protected Route)
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Get -Headers $headers
```

### 5. Logout
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/auth/logout" -Method Post
```

---

## Using Postman

### 1. Register
- **Method:** POST
- **URL:** `http://localhost:3000/api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "Password123!"
}
```

### 2. Login
- **Method:** POST
- **URL:** `http://localhost:3000/api/auth/login`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "email": "john@example.com",
  "password": "Password123!"
}
```

### 3. Get Profile
- **Method:** GET
- **URL:** `http://localhost:3000/api/user/profile`
- **Headers:** 
  - `Authorization: Bearer <your_token_here>`

---

## Error Examples

### Invalid Password (Missing Symbol)
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "Password123"
}
```
**Response:**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "password",
      "message": "Password must contain at least one symbol (!@#$%^&*(),.?\":{}|<>)"
    }
  ]
}
```

### Duplicate Email
```json
{
  "success": false,
  "message": "Email is already registered"
}
```

### Invalid Credentials
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### Unauthorized Access (No Token)
```json
{
  "success": false,
  "message": "No token provided. Authorization denied."
}
```

### Expired Token
```json
{
  "success": false,
  "message": "Token has expired. Please login again."
}
```

