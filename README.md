# HR Solutions v2

> A modern, Vercel-deployable port of the [HR-Solutions HRIS application](https://github.com/sceiiya/kodego-capstone_hr-solutions)

This is a complete rewrite of the original Laravel/PHP HR Solutions capstone project, rebuilt with modern web technologies for seamless deployment on Vercel. All original features have been preserved and enhanced with a clean, responsive UI.

## Features

### 1. Job Application Submission
- Public careers page with open job listings
- Interactive job application form with comprehensive fields
- Application status tracking for applicants
- View submitted applications

### 2. Account Authentication (Demo)
- Clean sign-in / sign-up flow
- **One-click Demo Login buttons:**
  - Demo Employee - Test the employee dashboard and incentive points
  - Demo HR Admin - Test the admin panel and application management
  - Demo Applicant - Test the job application flow
- Role-based access control (Applicant, Employee, Admin)

### 3. Employee Incentive Points Accumulation
- Employee dashboard showing earned incentive points
- Claim task points (+255 points per task)
- Convert points to payroll bonus ($0.01 per point)
- Points activity log
- Minimum 500 points required to convert
- 15-day cooldown between conversions

### 4. HR Admin Panel
- Review and manage job applications (approve/reject)
- Employee management (create, view, archive)
- Award incentive points to employees
- View all employees and their points

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router v7
- **Icons:** Lucide React
- **State:** React Context + localStorage persistence
- **Deployment:** Vercel (zero-config)

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Installation

```bash
# Clone the repository
git clone https://github.com/sceiiya/hr-solutions-v2.git
cd hr-solutions-v2

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Build for Production

```bash
pnpm build
```

### Preview Production Build

```bash
pnpm preview
```

## Deployment to Vercel

This project is configured for zero-config Vercel deployment:

1. Push to GitHub
2. Import project in Vercel
3. Deploy!

The `vercel.json` file handles SPA routing automatically.

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Layout/       # App layout (Navbar, Sidebar)
│   └── ProtectedRoute.tsx
├── context/          # React Context providers
│   ├── AuthContext.tsx   # Authentication state
│   └── DataContext.tsx   # Application data state
├── data/             # Seed data for demo
├── pages/            # Page components
│   ├── admin/        # Admin-only pages
│   └── ...           # Other pages
├── types/            # TypeScript type definitions
├── App.tsx           # Main app with routing
└── main.tsx          # Entry point
```

## Original Project

This is a modern port of the original [kodego-capstone_hr-solutions](https://github.com/sceiiya/kodego-capstone_hr-solutions) repository, which was built with:

- Laravel 10 (PHP)
- MySQL
- Blade Templates
- Tailwind CSS
- Bootstrap

The original was hosted at `hr-solutions.wd49p.com` and developed as a KodEgo bootcamp capstone project.

## Structure & Feature Parity

| Original Laravel Feature | Vercel-Ready Port |
|--------------------------|-------------------|
| `/login` - Email/password login | ✅ `/login` - Demo login buttons + form |
| `/register` - User registration | ✅ `/register` - Full registration form |
| `/home` - Role-based dashboard | ✅ `/dashboard` - Dynamic role-based content |
| `/apply` - Job application form | ✅ `/apply` - Complete application form |
| `/application/status` - View applications | ✅ `/application-status` - Status tracking |
| `/team/points/{id}/show` - Points dashboard | ✅ `/my-points` - Interactive points system |
| `/admin/employee/show` - Employee list | ✅ `/admin/employees` - Full CRUD |
| `/admin/employee/register` - Create employee | ✅ `/admin/create-employee` - Create form |
| Points increment (`/team/points/.../increment`) | ✅ Claim task points button |
| Points conversion (`/team/points/.../convert`) | ✅ Convert points button with validation |
| Application status updates (admin) | ✅ `/admin/applications` - Approve/reject |
| Role-based middleware | ✅ ProtectedRoute with role checks |
| Session/database storage | ✅ localStorage persistence |
| Email verification | 🔄 Demo mode (no actual email) |
| Google OAuth | 🔄 Demo mode (one-click demo login) |
| PDF generation | 🔄 Application view modal |

## Demo Accounts

The app comes with pre-seeded demo data:

| Role | Email | Description |
|------|-------|-------------|
| Employee | john.doe@hrsolns.demo | Has existing points |
| Admin | admin@hrsolns.demo | Full admin access |
| Applicant | jane.smith@email.com | Has submitted application |

## License

This project is open source, originally developed as a KodEgo bootcamp capstone project.

---

*Built with ❤️ using React, TypeScript, and Tailwind CSS*
