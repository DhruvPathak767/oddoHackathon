# Dayflow HRMS - Oddo Hackathon

A comprehensive Human Resource Management System built with React and Node.js.

## 🚀 Features

- **Authentication & Authorization**
  - Secure login/signup with JWT
  - Role-based access (Admin, HR, Employee)
  - Email verification

- **Admin Dashboard**
  - Real-time employee statistics
  - Attendance monitoring
  - Leave request approvals
  - Employee management

- **Employee Features**
  - Profile management
  - Attendance tracking
  - Leave application
  - Payroll viewing

- **Reports & Analytics**
  - Employee reports
  - Attendance analytics
  - Leave statistics

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Lucide Icons
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MySQL
- JWT Authentication
- Bcrypt
- Express Validator

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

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
```env
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=hrms_db
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
```

4. Create database schema:
```bash
# Import the SQL schema (if provided)
# Or run migrations
```

5. Seed admin user:
```bash
node seed-admin.js
```

6. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3003`

## 🔐 Default Admin Credentials

After running the seed script:
- **Email**: admin@test.com
- **Password**: admin@17

## 📁 Project Structure

```
oddoHackathon/
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # React context (Auth)
│   │   ├── pages/          # Page components
│   │   ├── routes/         # Route configuration
│   │   ├── services/       # API services
│   │   └── App.jsx
│   └── package.json
│
├── backend/                # Node.js backend
│   ├── config/            # Database config
│   ├── controller/        # Route controllers
│   ├── middleware/        # Auth & validation
│   ├── model/             # Database models
│   ├── routes/            # API routes
│   ├── utils/             # Utilities
│   ├── app.js             # Express app
│   └── package.json
│
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify/:token` - Verify email

### Admin
- `GET /api/admin/dashboard/summary` - Dashboard stats
- `GET /api/admin/employees` - List all employees
- `GET /api/admin/leaves` - View leave requests
- `PATCH /api/admin/leaves/:id` - Approve/reject leave

### Employee
- `GET /api/employee/profile` - Get profile
- `PUT /api/employee/profile` - Update profile
- `GET /api/employee/attendance` - View attendance
- `POST /api/employee/attendance` - Mark attendance
- `POST /api/employee/leaves` - Apply for leave

## 🎨 UI Features

- Modern glassmorphism design
- Responsive layout
- Dark mode support
- Smooth animations
- Toast notifications
- Loading states

## 🔒 Security

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Role-based authorization
- Input validation
- SQL injection prevention

## 👥 User Roles

1. **ADMIN** - Full system access
2. **HR** - Employee and leave management
3. **EMPLOYEE** - Basic features (profile, attendance, leaves)

## 🧪 Testing

To test the application:
1. Start both backend and frontend servers
2. Login with admin credentials
3. Create test employees via signup
4. Test various features (attendance, leaves, etc.)

## 📝 License

This project is created for the Oddo Hackathon.

## 🤝 Contributing

This is a hackathon project. For any issues or suggestions, please contact the team.

## 📧 Contact

For questions or support, reach out to the development team.

---

**Built with ❤️ for Oddo Hackathon**
