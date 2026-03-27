# Teacher Portal — Full Stack Interview Task

A full-stack application built with **CodeIgniter 4** (REST API) and **React** (Vite frontend), featuring JWT authentication and a premium dark-mode UI.

---

## 📁 Project Structure

```
interview task/
├── backend/          # CodeIgniter 4 REST API
│   ├── app/
│   │   ├── Controllers/  AuthController.php, TeacherController.php
│   │   ├── Models/       AuthUserModel.php, TeacherModel.php
│   │   ├── Libraries/    JwtHelper.php
│   │   ├── Filters/      JwtFilter.php
│   │   ├── Config/       Routes.php, Filters.php
│   │   └── Database/Migrations/
│   ├── .env
│   └── composer.json
├── frontend/         # React + Vite frontend
│   └── src/
│       ├── pages/    Login, Register, Dashboard, UsersPage, TeachersPage, AddTeacher
│       ├── components/ Sidebar
│       ├── context/  AuthContext
│       └── api/      axios.js
└── database/
    └── schema.sql    # DB export with sample data
```

---

## ⚙️ Setup — Backend (CodeIgniter 4)

### Prerequisites
- PHP >= 8.1
- Composer
- MySQL

### Steps

```bash
# 1. Install PHP from https://windows.php.net/download/ and add to PATH
# 2. Install Composer from https://getcomposer.org/

# 3. Navigate to backend
cd "interview task/backend"

# 4. Install dependencies
composer install

# 5. Create the database
# In MySQL run:
#   CREATE DATABASE interview_db;
# Or import the full schema:
mysql -u root -p < ../database/schema.sql

# 6. Configure .env (already set for default root/no-password)
# Edit backend/.env if your MySQL credentials differ:
#   database.default.username = root
#   database.default.password = yourpassword

# 7. Run migrations (or use the schema.sql above instead)
php spark migrate

# 8. Start the API server
php spark serve
# → API runs at http://localhost:8080
```

---

## ⚙️ Setup — Frontend (React)

### Prerequisites
- Node.js >= 18

### Steps

```bash
# 1. Navigate to frontend
cd "interview task/frontend"

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → App runs at http://localhost:5173
```

---

## 🔌 API Endpoints

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| POST | `/api/register` | No | Register a new user |
| POST | `/api/login` | No | Login → returns JWT token |
| GET | `/api/me` | ✅ Bearer | Get current user |
| GET | `/api/users` | ✅ Bearer | List all auth_users |
| POST | `/api/teachers` | ✅ Bearer | Create user + teacher (atomic) |
| GET | `/api/teachers` | ✅ Bearer | List all teachers (joined with users) |
| GET | `/api/teachers/:id` | ✅ Bearer | Get single teacher |
| PUT | `/api/teachers/:id` | ✅ Bearer | Update teacher |
| DELETE | `/api/teachers/:id` | ✅ Bearer | Delete teacher + user |

### Example — Register
```bash
curl -X POST http://localhost:8080/api/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","first_name":"Test","last_name":"User","password":"pass123"}'
```

### Example — Login
```bash
curl -X POST http://localhost:8080/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"pass123"}'
```

### Example — Add Teacher (protected)
```bash
curl -X POST http://localhost:8080/api/teachers \
  -H "Authorization: Bearer <your_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "email":"jane@univ.edu", "first_name":"Jane", "last_name":"Smith",
    "password":"pass123", "university_name":"IIT Delhi",
    "gender":"female", "year_joined":2021, "subject":"Physics"
  }'
```

---

## 🗄️ Database Schema

```
auth_user (id, email, first_name, last_name, password, phone, is_active, created_at, updated_at)
teachers  (id, user_id[FK], university_name, gender, year_joined, subject, qualification, bio, created_at, updated_at)
```

**Relationship:** `teachers.user_id → auth_user.id` (1-to-1, CASCADE DELETE)

**Sample login credentials (from schema.sql):**  
- Email: `riya.sharma@uni.com` | Password: `password123`

---

## 🎨 Frontend Pages

| Route | Page |
|-------|------|
| `/login` | Login with JWT |
| `/register` | Register account |
| `/dashboard` | Stats overview |
| `/users` | auth_user datatable |
| `/teachers` | Teachers datatable (joined) |
| `/teachers/add` | Add teacher form (both tables) |

---

## 📸 Screenshots

**Dashboard:**  
![Dashboard Page](./screenshots/dashboard.png)

**Teachers Datatable:**  
![Teachers Page](./screenshots/teachers.png)

**Auth Users Datatable:**  
![Users Page](./screenshots/users.png)
