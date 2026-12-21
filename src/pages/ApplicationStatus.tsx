import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { FileText, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import { useState } from 'react';
import type { JobApplication } from '../types';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function ApplicationStatus() {
  const { user } = useAuth();
  const { getApplicationsByUser } = useData();
  const [viewingApp, setViewingApp] = useState<JobApplication | null>(null);
  usePageSeo(PAGE_SEO.applicationStatus);

  if (!user) return null;

  const applications = getApplicationsByUser(user.id);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-slate-500" />;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6">
      <h1 className="text-3xl font-bold text-emerald-800 mb-6">Application Status</h1>

      {applications.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">No Applications Yet</h3>
          <p className="text-slate-500 mb-4">You haven't submitted any job applications.</p>
          <a 
            href="/apply"
            className="inline-flex items-center gap-2 btn-primary"
          >
            Apply Now
          </a>
        </div>
      ) : (
        <div className="bg-emerald-300 bg-opacity-70 rounded-lg p-4">
          <ul className="space-y-4">
            {applications.map((app) => (
              <li 
                key={app.id}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-emerald-700 text-slate-100 p-4 px-5 rounded-lg"
              >
                <div>
                  <div className="font-semibold text-lg">{app.jobPosition}</div>
                  <div className="text-emerald-200 text-sm">
                    Submitted: {new Date(app.createdAt).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusClass(app.status)}`}>
                    {getStatusIcon(app.status)}
                    <span className="capitalize">{app.status}</span>
                  </span>
                  
                  <button
                    onClick={() => setViewingApp(app)}
                    className="bg-emerald-900 hover:bg-emerald-800 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
                  >
                    <Eye className="w-4 h-4" /> View
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* View Application Modal */}
      {viewingApp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-emerald-400 text-white py-3 px-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">Application Details</h2>
              <button 
                onClick={() => setViewingApp(null)}
                className="text-white hover:text-emerald-100"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm text-slate-500">Full Name</label>
                  <p className="font-medium text-slate-800">
                    {viewingApp.firstName} {viewingApp.middleName} {viewingApp.lastName}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm text-slate-500">Position Applied</label>
                  <p className="font-medium text-slate-800">{viewingApp.jobPosition}</p>
                </div>
                
                <div>
                  <label className="block text-sm text-slate-500">Job Type</label>
                  <p className="font-medium text-slate-800">{viewingApp.jobType}</p>
                </div>
                
                <div>
                  <label className="block text-sm text-slate-500">Location</label>
                  <p className="font-medium text-slate-800">
                    {viewingApp.city}, {viewingApp.provinceState}, {viewingApp.country}
                  </p>
                </div>
              </div>
              
              <div className="border-t pt-4 mb-4">
                <h3 className="font-semibold text-slate-700 mb-2">Educational Background</h3>
                <p className="text-slate-600">{viewingApp.highestEd}</p>
                <p className="text-sm text-slate-500">{viewingApp.highestEdAttended}</p>
              </div>
              
              <div className="border-t pt-4 mb-4">
                <h3 className="font-semibold text-slate-700 mb-2">Occupational Background</h3>
                <p className="text-slate-600">{viewingApp.lastOccupation}</p>
                <p className="text-sm text-slate-500">{viewingApp.lastOccupationAttended}</p>
              </div>
              
              <div className="border-t pt-4 mb-4">
                <h3 className="font-semibold text-slate-700 mb-2">About</h3>
                <p className="text-slate-600">{viewingApp.aboutMe}</p>
              </div>
              
              <div className="border-t pt-4 flex items-center justify-between">
                <div>
                  <label className="block text-sm text-slate-500">Status</label>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusClass(viewingApp.status)}`}>
                    {getStatusIcon(viewingApp.status)}
                    <span className="capitalize">{viewingApp.status}</span>
                  </span>
                </div>
                
                <button
                  onClick={() => setViewingApp(null)}
                  className="btn-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
