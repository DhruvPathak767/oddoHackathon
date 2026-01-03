# Dayflow - HR Management System

**Every workday, perfectly aligned** ✨

A complete, production-ready frontend for a Human Resource Management System built with modern web technologies.

![Dayflow Preview](https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&h=600&fit=crop&crop=center)

## 🚀 Features

### 🔐 Authentication System
- **Sign Up**: Employee ID, Email, Password, Role selection
- **Sign In**: Email + Password with demo accounts
- **Role-based Access**: Admin/HR Officer and Employee roles
- **Protected Routes**: Automatic redirection based on authentication status

### 👥 User Roles & Dashboards

#### Employee Dashboard
- Personal profile overview
- Attendance tracking with check-in/check-out
- Leave request management
- Payroll and salary information
- Recent activity feed
- Notifications center

#### Admin/HR Dashboard
- Employee management overview
- Team attendance monitoring
- Leave approval system
- Payroll management for all employees
- Analytics and reporting
- Employee switching functionality

### 📊 Core Modules

#### 👤 Employee Profile Management
- **View Profile**: Personal details, job information, salary structure
- **Edit Profile**: Role-based editing permissions
- **Document Management**: Employment contracts, tax documents, insurance forms
- **Profile Pictures**: Avatar upload functionality

#### 📅 Attendance Management
- **Daily Tracking**: Check-in/check-out with timestamps
- **Status Monitoring**: Present, Absent, Half-day, Leave badges
- **Historical Data**: Weekly and monthly attendance views
- **Admin Overview**: Real-time team attendance dashboard

#### 📝 Leave & Time-off Management
- **Leave Application**: Multiple leave types (Paid, Sick, Unpaid, Personal, Emergency)
- **Approval Workflow**: Admin approval/rejection with comments
- **Leave Balance**: Visual tracking of remaining leave days
- **Status Tracking**: Pending, Approved, Rejected with detailed history

#### 💰 Payroll Management
- **Salary Structure**: Basic salary, allowances, deductions, bonuses
- **Payslip Generation**: Detailed breakdown with download functionality
- **Salary History**: Monthly tracking and comparisons
- **Admin Controls**: Salary updates and payroll processing

#### 📈 Reports & Analytics (Admin Only)
- **Attendance Reports**: Department-wise and individual tracking
- **Leave Statistics**: Usage patterns and trends
- **Payroll Summaries**: Comprehensive financial overviews
- **Performance Metrics**: Department and employee analytics
- **Interactive Charts**: Visual data representation placeholders

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with Vite
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS with custom design system
- **HTTP Client**: Axios (configured for API integration)
- **State Management**: Context API for authentication and global state
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Build Tool**: Vite for fast development and optimized builds

## 🎨 Design System

### Visual Theme
- **Corporate HR Software Aesthetic**: Professional and clean interface
- **Color Palette**: Soft blue/teal gradient theme with semantic colors
- **Glassmorphism**: Modern glass-effect cards with backdrop blur
- **Typography**: Inter font family for excellent readability
- **Responsive Design**: Mobile-first approach with tablet and desktop optimization

### UI Components
- **Reusable Components**: Consistent button styles, form inputs, status badges
- **Smooth Animations**: Hover effects, transitions, and loading states
- **Accessibility**: ARIA labels, keyboard navigation, color contrast compliance
- **Loading States**: Skeleton screens and spinners for better UX

## 📁 Project Structure

```
src/
├── components/
│   ├── common/           # Reusable UI components
│   └── layout/           # Layout components (Sidebar, Navbar)
├── pages/
│   ├── auth/            # Authentication pages
│   ├── dashboard/       # Dashboard pages
│   └── [features]/      # Feature-specific pages
├── layouts/             # Page layouts
├── context/             # React Context providers
├── routes/              # Route configuration
├── assets/              # Static assets
└── styles/              # Global styles and Tailwind config
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dayflow-hrms
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Demo Accounts

#### Admin/HR Manager
- **Email**: `admin@dayflow.com`
- **Password**: `admin123`
- **Access**: Full system administration

#### Employee
- **Email**: `employee@dayflow.com`
- **Password**: `emp123`
- **Access**: Personal dashboard and features

## 🔧 Configuration

### Environment Setup
Create a `.env` file for environment-specific configurations:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_NAME=Dayflow
VITE_APP_VERSION=1.0.0
```

### Tailwind Customization
The design system is fully customizable through `tailwind.config.js`:
- Custom color palette
- Typography scales
- Animation utilities
- Component classes

## 🌐 API Integration Ready

The application is structured for easy backend integration:

- **Axios Configuration**: Centralized HTTP client setup
- **Mock Data**: Realistic data structures for all features
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Built-in loading indicators for async operations

### API Endpoints Structure
```javascript
// Authentication
POST /auth/login
POST /auth/register
POST /auth/logout

// Employee Management
GET /employees
GET /employees/:id
PUT /employees/:id

// Attendance
GET /attendance
POST /attendance/checkin
POST /attendance/checkout

// Leave Management
GET /leaves
POST /leaves
PUT /leaves/:id/approve
PUT /leaves/:id/reject

// Payroll
GET /payroll
GET /payroll/:employeeId
PUT /payroll/:employeeId
```

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Enhanced layouts for tablet screens
- **Desktop Experience**: Full-featured desktop interface
- **Touch Friendly**: Large touch targets and gesture support

## 🔒 Security Features

- **Role-based Access Control**: Strict permission enforcement
- **Protected Routes**: Authentication-required pages
- **Input Validation**: Client-side form validation
- **XSS Protection**: Sanitized user inputs
- **Secure Storage**: Proper token management

## 🚀 Production Deployment

### Build for Production
```bash
npm run build
# or
yarn build
```

### Preview Production Build
```bash
npm run preview
# or
yarn preview
```

### Deployment Options
- **Vercel**: Zero-config deployment
- **Netlify**: Continuous deployment from Git
- **AWS S3 + CloudFront**: Scalable static hosting
- **Docker**: Containerized deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: Modern HR software interfaces
- **Icons**: Lucide React icon library
- **Images**: Unsplash for demo avatars and backgrounds
- **Fonts**: Inter font family by Rasmus Andersson

---

**Built with ❤️ for modern HR management**

*Dayflow - Every workday, perfectly aligned*