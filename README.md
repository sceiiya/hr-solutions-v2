# HR Solutions V2

A modern, Vercel-ready rewrite of the [HR Solutions HRIS capstone](https://github.com/sceiiya/kodego-capstone_hr-solutions), originally built with Laravel, MySQL, and Blade templates.

**Live demo:** https://hr-solutions-v2.vercel.app

## Key Features

- **Careers and job applications:** public careers page (`/careers`), application form (`/apply`), and application status tracking (`/application-status`)
- **Demo authentication:** login (`/login`) and registration (`/register`), plus one-click demo login buttons for Employee, HR Admin, and Applicant roles
- **Role-based access control:** Applicant, Employee, and Admin routes guarded by `ProtectedRoute`
- **Role-based dashboard (`/dashboard`)** with dynamic content per role
- **Employee incentive points (`/my-points`):** claim task points, convert points to a payroll bonus with a minimum balance and cooldown, and view the points activity log
- **Employee pages:** employee directory (`/employees`), attendance (`/attendance`), and payroll (`/payroll`)
- **HR admin panel:** review and approve/reject applications (`/admin/applications`), manage employees (`/admin/employees`), create employees (`/admin/create-employee`), and award points (`/admin/award-points`)
- **Client-side persistence** with `localStorage` and pre-seeded demo data
- **Responsive layout** with navbar and sidebar

## Demo Accounts

Login matches by email (demo mode; no password check or email delivery).

| Role | Email |
|------|-------|
| Employee | `john.doe@hrsolns.demo` |
| Admin | `admin@hrsolns.demo` |
| Applicant | `jane.smith@email.com` |

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v3
- React Router v7
- React Context for auth and app data, persisted in `localStorage`
- Lucide React icons
- oxlint for linting
- Deployed on Vercel (SPA rewrites via `vercel.json`)

## Local Development

Requires Node.js 18+ and pnpm.

```bash
git clone https://github.com/sceiiya/hr-solutions-v2.git
cd hr-solutions-v2
git checkout prime

pnpm install
pnpm dev
```

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `pnpm dev` | `vite` | Start the development server |
| `pnpm build` | `tsc -b && vite build` | Type-check and build to `dist/` |
| `pnpm preview` | `vite preview` | Preview the production build |
| `pnpm lint` | `oxlint . --deny-warnings -D correctness` | Run the linter |

## Environment Variables

None required.

## Project Structure

```
src/
├── components/
│   ├── Layout/          # AppLayout, Navbar, Sidebar
│   └── ProtectedRoute.tsx
├── context/             # AuthContext, DataContext
├── data/                # Seed data
├── pages/               # Public, applicant, and employee pages
│   └── admin/           # Admin-only pages
├── types/
├── App.tsx              # Routes
└── main.tsx
```
