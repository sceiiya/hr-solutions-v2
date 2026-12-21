import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Compass, 
  FileText, 
  Users, 
  Clock, 
  Award, 
  DollarSign, 
  HelpCircle,
  ClipboardList,
  UserPlus
} from 'lucide-react';

export function Sidebar() {
  const { user } = useAuth();
  
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center py-2 md:py-3 ps-3 text-slate-100 hover:text-emerald-200 transition-all ease-in-out ${
      isActive ? 'text-emerald-200 bg-emerald-600 bg-opacity-30' : ''
    }`;

  const iconClass = "w-5 h-5 md:w-6 md:h-6";

  return (
    <aside className="w-16 md:w-1/6 bg-emerald-400 text-slate-100 fixed left-0 top-[60px] bottom-0 md:bottom-auto overflow-hidden transition-all duration-500 ease-in-out z-40">
      <nav aria-label="Sidebar" className="mt-6">
        <ul className="space-y-1">
          {/* Dashboard - All roles */}
          <li>
            <NavLink to="/dashboard" className={linkClass}>
              <Compass className={iconClass} />
              <span className="ml-3 hidden md:inline truncate">Dashboard</span>
            </NavLink>
          </li>

          {/* Applicant-specific links */}
          {user?.role === 'applicant' && (
            <>
              <li>
                <NavLink to="/apply" className={linkClass}>
                  <FileText className={iconClass} />
                  <span className="ml-3 hidden md:inline truncate">Apply Now</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/application-status" className={linkClass}>
                  <ClipboardList className={iconClass} />
                  <span className="ml-3 hidden md:inline truncate">Status</span>
                </NavLink>
              </li>
            </>
          )}

          {/* Employee-specific links */}
          {user?.role === 'employee' && (
            <>
              <li>
                <NavLink to="/employees" className={linkClass}>
                  <Users className={iconClass} />
                  <span className="ml-3 hidden md:inline truncate">Employees</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/attendance" className={linkClass}>
                  <Clock className={iconClass} />
                  <span className="ml-3 hidden md:inline truncate">Attendance</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/my-points" className={linkClass}>
                  <Award className={iconClass} />
                  <span className="ml-3 hidden md:inline truncate">My Points</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/payroll" className={linkClass}>
                  <DollarSign className={iconClass} />
                  <span className="ml-3 hidden md:inline truncate">Payroll</span>
                </NavLink>
              </li>
            </>
          )}

          {/* Admin-specific links */}
          {user?.role === 'admin' && (
            <>
              <li>
                <NavLink to="/admin/employees" className={linkClass}>
                  <Users className={iconClass} />
                  <span className="ml-3 hidden md:inline truncate">Employees</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/admin/applications" className={linkClass}>
                  <ClipboardList className={iconClass} />
                  <span className="ml-3 hidden md:inline truncate">Applications</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/admin/award-points" className={linkClass}>
                  <Award className={iconClass} />
                  <span className="ml-3 hidden md:inline truncate">Award Points</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/admin/create-employee" className={linkClass}>
                  <UserPlus className={iconClass} />
                  <span className="ml-3 hidden md:inline truncate">Add Employee</span>
                </NavLink>
              </li>
            </>
          )}

          {/* About Us - All roles */}
          <li>
            <NavLink to="/about" className={linkClass}>
              <HelpCircle className={iconClass} />
              <span className="ml-3 hidden md:inline truncate">About Us</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
