import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  FileText, 
  ClipboardList, 
  Award, 
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function Dashboard() {
  const { user } = useAuth();
  const { getApplicationsByUser, getPointsByUser, applications, getEmployees } = useData();
  usePageSeo(PAGE_SEO.dashboard);

  if (!user) return null;

  const userApplications = getApplicationsByUser(user.id);
  const userPoints = getPointsByUser(user.id);
  const allEmployees = getEmployees();

  return (
    <div className="max-w-6xl mx-auto py-6">
      <h1 className="text-3xl font-bold text-emerald-800 mb-6">
        Welcome, {user.firstName}!
      </h1>
      
      <p className="text-slate-600 mb-8">
        You are logged in as <span className="font-semibold capitalize bg-emerald-100 px-2 py-1 rounded">{user.role}</span>
      </p>

      {/* Applicant Dashboard */}
      {user.role === 'applicant' && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link to="/apply" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center">
                <FileText className="w-7 h-7 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800">Apply Now</h2>
                <p className="text-slate-500 text-sm">Submit a new job application</p>
              </div>
            </div>
          </Link>
          
          <Link to="/application-status" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-cyan-100 rounded-full flex items-center justify-center">
                <ClipboardList className="w-7 h-7 text-cyan-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800">Application Status</h2>
                <p className="text-slate-500 text-sm">
                  {userApplications.length} application{userApplications.length !== 1 ? 's' : ''} submitted
                </p>
              </div>
            </div>
          </Link>
          
          <Link to="/careers" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-purple-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800">Browse Jobs</h2>
                <p className="text-slate-500 text-sm">View all open positions</p>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Employee Dashboard */}
      {user.role === 'employee' && (
        <>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="stat-card">
              <div className="text-slate-50">Total Points</div>
              <div className="text-3xl font-bold text-white">{userPoints?.totalPoints || 0}</div>
            </div>
            <div className="stat-card">
              <div className="text-slate-50">Unused Points</div>
              <div className="text-3xl font-bold text-white">{userPoints?.unusedPoints || 0}</div>
            </div>
            <div className="stat-card">
              <div className="text-slate-50">Converted Points</div>
              <div className="text-3xl font-bold text-white">{userPoints?.convertedPoints || 0}</div>
            </div>
          </div>
          
          <div className="bg-emerald-500 bg-opacity-80 rounded-lg p-6 text-center mb-8">
            <div className="text-slate-50 font-semibold">To be added next payroll</div>
            <div className="text-3xl font-bold text-white">
              ${((userPoints?.convertedPoints || 0) / 100).toFixed(2)}
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/my-points" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Award className="w-7 h-7 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">My Points</h2>
                  <p className="text-slate-500 text-sm">View and manage your incentive points</p>
                </div>
              </div>
            </Link>
            
            <Link to="/employees" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-cyan-100 rounded-full flex items-center justify-center">
                  <Users className="w-7 h-7 text-cyan-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Team Directory</h2>
                  <p className="text-slate-500 text-sm">View your colleagues</p>
                </div>
              </div>
            </Link>
            
            <Link to="/attendance" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
                  <Clock className="w-7 h-7 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Attendance</h2>
                  <p className="text-slate-500 text-sm">Track your attendance</p>
                </div>
              </div>
            </Link>
          </div>
        </>
      )}

      {/* Admin Dashboard */}
      {user.role === 'admin' && (
        <>
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-emerald-600" />
                <div>
                  <div className="text-2xl font-bold text-slate-800">{allEmployees.length}</div>
                  <div className="text-sm text-slate-500">Total Employees</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <Clock className="w-8 h-8 text-yellow-600" />
                <div>
                  <div className="text-2xl font-bold text-slate-800">
                    {applications.filter(a => a.status === 'processing').length}
                  </div>
                  <div className="text-sm text-slate-500">Pending Applications</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-slate-800">
                    {applications.filter(a => a.status === 'approved').length}
                  </div>
                  <div className="text-sm text-slate-500">Approved</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-8 h-8 text-red-600" />
                <div>
                  <div className="text-2xl font-bold text-slate-800">
                    {applications.filter(a => a.status === 'rejected').length}
                  </div>
                  <div className="text-sm text-slate-500">Rejected</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/admin/applications" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center">
                  <ClipboardList className="w-7 h-7 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Applications</h2>
                  <p className="text-slate-500 text-sm">Review job applications</p>
                </div>
              </div>
            </Link>
            
            <Link to="/admin/employees" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-cyan-100 rounded-full flex items-center justify-center">
                  <Users className="w-7 h-7 text-cyan-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Employees</h2>
                  <p className="text-slate-500 text-sm">Manage employee records</p>
                </div>
              </div>
            </Link>
            
            <Link to="/admin/award-points" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
                  <Award className="w-7 h-7 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Award Points</h2>
                  <p className="text-slate-500 text-sm">Give incentive points</p>
                </div>
              </div>
            </Link>
            
            <Link to="/admin/create-employee" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center">
                  <Users className="w-7 h-7 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Add Employee</h2>
                  <p className="text-slate-500 text-sm">Create new employee</p>
                </div>
              </div>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
