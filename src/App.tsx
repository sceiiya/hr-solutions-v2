import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { AppLayout } from './components/Layout/AppLayout';
import { ProtectedRoute } from './components/ProtectedRoute';

import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Careers } from './pages/Careers';
import { Apply } from './pages/Apply';
import { ApplicationStatus } from './pages/ApplicationStatus';
import { MyPoints } from './pages/MyPoints';
import { Employees } from './pages/Employees';
import { Attendance } from './pages/Attendance';
import { Payroll } from './pages/Payroll';
import { About } from './pages/About';

import { AdminApplications } from './pages/admin/AdminApplications';
import { AdminEmployees } from './pages/admin/AdminEmployees';
import { AwardPoints } from './pages/admin/AwardPoints';
import { CreateEmployee } from './pages/admin/CreateEmployee';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/about" element={<About />} />

              {/* Protected Routes - All authenticated users */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />

              {/* Applicant Routes */}
              <Route path="/apply" element={
                <ProtectedRoute allowedRoles={['applicant']}>
                  <Apply />
                </ProtectedRoute>
              } />
              <Route path="/application-status" element={
                <ProtectedRoute allowedRoles={['applicant']}>
                  <ApplicationStatus />
                </ProtectedRoute>
              } />

              {/* Employee Routes */}
              <Route path="/my-points" element={
                <ProtectedRoute allowedRoles={['employee']}>
                  <MyPoints />
                </ProtectedRoute>
              } />
              <Route path="/employees" element={
                <ProtectedRoute allowedRoles={['employee', 'admin']}>
                  <Employees />
                </ProtectedRoute>
              } />
              <Route path="/attendance" element={
                <ProtectedRoute allowedRoles={['employee']}>
                  <Attendance />
                </ProtectedRoute>
              } />
              <Route path="/payroll" element={
                <ProtectedRoute allowedRoles={['employee']}>
                  <Payroll />
                </ProtectedRoute>
              } />

              {/* Admin Routes */}
              <Route path="/admin/applications" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminApplications />
                </ProtectedRoute>
              } />
              <Route path="/admin/employees" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminEmployees />
                </ProtectedRoute>
              } />
              <Route path="/admin/award-points" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AwardPoints />
                </ProtectedRoute>
              } />
              <Route path="/admin/create-employee" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <CreateEmployee />
                </ProtectedRoute>
              } />

              {/* Legacy route redirects */}
              <Route path="/home" element={<Navigate to="/dashboard" replace />} />
              <Route path="/team/*" element={<Navigate to="/dashboard" replace />} />

              {/* Catch all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
