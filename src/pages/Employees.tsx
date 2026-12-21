import { useData } from '../context/DataContext';
import { Users, Mail, Briefcase, MapPin } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function Employees() {
  usePageSeo(PAGE_SEO.employees);
  const { getEmployees } = useData();
  const employees = getEmployees().filter(e => e.role === 'employee' || e.role === 'admin');

  return (
    <div className="max-w-6xl mx-auto py-6">
      <h1 className="text-3xl font-bold text-emerald-800 mb-6">Team Directory</h1>

      {employees.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">No Team Members Yet</h3>
          <p className="text-slate-500">The team directory is currently empty.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((emp) => (
            <div key={emp.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-emerald-400 h-16"></div>
              <div className="p-6 pt-0 -mt-8">
                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 ring-4 ring-white">
                  {emp.firstName[0]}{emp.lastName[0]}
                </div>
                
                <h3 className="text-lg font-bold text-slate-800">
                  {emp.firstName} {emp.lastName}
                </h3>
                
                <p className="text-emerald-600 font-medium mb-3">
                  {emp.jobPosition || 'Team Member'}
                </p>
                
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>{emp.email}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-slate-400" />
                    <span>{emp.jobType || 'N/A'}</span>
                  </div>
                  
                  {emp.city && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span>{emp.city}, {emp.country}</span>
                    </div>
                  )}
                </div>
                
                <div className="mt-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                    emp.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {emp.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
