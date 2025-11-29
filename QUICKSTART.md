# Quick Start Guide

## Prerequisites Checklist
- [ ] Node.js installed (v14 or higher)
- [ ] MySQL Server installed and running
- [ ] npm or yarn installed

## Setup Steps

### 1. Configure Environment Variables
Open `.env` and update with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=auth_db
JWT_SECRET=generate_a_strong_random_secret_here
```

**Important:** Change `JWT_SECRET` to a strong random string in production!

### 2. Create Database
Open MySQL command line or MySQL Workbench and run:
```sql
CREATE DATABASE auth_db;
```

The users table will be created automatically when you start the server.

### 3. Start the Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

You should see:
```
✓ Database connected successfully
✓ Users table ready
========================================
🚀 Server running on port 3000
📍 Environment: development
🔗 Health check: http://localhost:3000/health
========================================
```

### 4. Test the API
Open a new terminal and test the health endpoint:

**PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/health" -Method Get
```

**curl:**
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-11-26T17:01:03.000Z"
}
```

### 5. Register a User
**PowerShell:**
```powershell
$body = @{
    username = "testuser"
    email = "test@example.com"
    password = "Test123!"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" -Method Post -Body $body -ContentType "application/json"
```

### 6. Login
**PowerShell:**
```powershell
$body = @{
    email = "test@example.com"
    password = "Test123!"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" -Method Post -Body $body -ContentType "application/json"
$token = $response.data.token
Write-Host "Your Token: $token"
```

### 7. Access Protected Route
**PowerShell:**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Get -Headers $headers
```

## Troubleshooting

### Database Connection Failed
- Verify MySQL is running
- Check DB credentials in `.env`
- Ensure database `auth_db` exists

### Port Already in Use
Change `PORT` in `.env` to a different port (e.g., 3001)

### Module Not Found
Run `npm install` again

### Token Expired
Login again to get a new token (default expiry: 1 hour)

## Next Steps
- See `API_EXAMPLES.md` for more detailed API examples
- See `README.md` for full documentation
- Update `JWT_SECRET` in `.env` before deploying to production
- Consider implementing email verification for registration
- Add password reset functionality
- Implement refresh tokens for extended sessions

## Project Structure
```
jnard_login/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   └── userController.js     # User management logic
├── middleware/
│   ├── auth.js               # JWT verification
│   └── validation.js         # Input validation rules
├── routes/
│   ├── auth.js               # Auth endpoints
│   └── user.js               # User endpoints
├── .env                      # Environment variables
├── .env.example              # Environment template
├── .gitignore                # Git ignore rules
├── package.json              # Dependencies
├── server.js                 # Main application file
├── README.md                 # Full documentation
├── API_EXAMPLES.md           # API request examples
└── QUICKSTART.md             # This file
```

