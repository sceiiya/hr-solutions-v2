import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { jobOpenings } from '../data/seedData';
import { Briefcase, Users, Award, ArrowRight, MapPin, Clock } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function Home() {
  const { isAuthenticated, user } = useAuth();
  usePageSeo(PAGE_SEO.home);

  if (isAuthenticated) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h1 className="text-3xl font-bold text-emerald-800 mb-4">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-slate-600 mb-6">
            You are logged in as <span className="font-semibold capitalize">{user?.role}</span>
          </p>
          
          {user?.role === 'applicant' && (
            <Link 
              to="/apply"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-md transition-all"
            >
              Apply Now <ArrowRight className="w-5 h-5" />
            </Link>
          )}
          
          {user?.role === 'employee' && (
            <Link 
              to="/my-points"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-md transition-all"
            >
              View My Points <Award className="w-5 h-5" />
            </Link>
          )}
          
          {user?.role === 'admin' && (
            <Link 
              to="/admin/applications"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-md transition-all"
            >
              Review Applications <Users className="w-5 h-5" />
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-emerald-800 mb-6">
            HR Solutions
          </h1>
          <p className="text-xl text-slate-700 mb-8 max-w-2xl mx-auto">
            Your trusted partner in Human Resource Information Management. 
            Streamline your HR processes, manage employees, and build a better workplace.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link 
              to="/careers"
              className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-8 rounded-md transition-all text-lg"
            >
              <Briefcase className="w-5 h-5" /> View Open Positions
            </Link>
            <Link 
              to="/login"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-emerald-600 font-semibold py-3 px-8 rounded-md transition-all text-lg border-2 border-emerald-500"
            >
              Sign In to Portal
            </Link>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-7 h-7 text-emerald-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">Job Applications</h2>
              <p className="text-slate-600">
                Easy-to-use application system for candidates to apply for open positions.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-emerald-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">Employee Management</h2>
              <p className="text-slate-600">
                Comprehensive tools to manage employee records, attendance, and more.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-7 h-7 text-emerald-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">Incentive Points</h2>
              <p className="text-slate-600">
                Reward employees with points that convert to real payroll bonuses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings Preview */}
      <section className="py-16 px-4 bg-white bg-opacity-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-emerald-800 text-center mb-10">
            Current Openings
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobOpenings.slice(0, 3).map((job) => (
              <div key={job.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-bold text-slate-800 mb-2">{job.title}</h3>
                <p className="text-emerald-600 font-medium mb-3">{job.department}</p>
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {job.type}
                  </span>
                </div>
                <Link 
                  to="/careers"
                  className="text-emerald-600 hover:text-emerald-700 font-medium inline-flex items-center gap-1"
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link 
              to="/careers"
              className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold text-lg"
            >
              View all positions <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
