import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Clock, CheckCircle, XCircle, Eye, Filter } from 'lucide-react';
import type { JobApplication } from '../../types';
import { usePageSeo } from '../../hooks/usePageSeo';
import { PAGE_SEO } from '../../seo/pages';

export function AdminApplications() {
  usePageSeo(PAGE_SEO.adminApplications);
  const { applications, updateApplicationStatus } = useData();
  const [viewingApp, setViewingApp] = useState<JobApplication | null>(null);
  const [filter, setFilter] = useState<'all' | 'processing' | 'approved' | 'rejected'>('all');

  const filteredApps = filter === 'all' 
    ? applications 
    : applications.filter(app => app.status === filter);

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

  const handleStatusChange = (appId: string, newStatus: JobApplication['status']) => {
    updateApplicationStatus(appId, newStatus);
    if (viewingApp?.id === appId) {
      setViewingApp({ ...viewingApp, status: newStatus });
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-emerald-800">Job Applications</h1>
        
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-slate-500" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}
            className="px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
          >
            <option value="all">All Applications</option>
            <option value="processing">Processing</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {filteredApps.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <Clock className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">No Applications</h3>
          <p className="text-slate-500">
            {filter === 'all' 
              ? 'No job applications have been submitted yet.'
              : `No ${filter} applications found.`}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-emerald-400 text-white">
                <tr>
                  <th className="text-left py-3 px-4">Applicant</th>
                  <th className="text-left py-3 px-4">Position</th>
                  <th className="text-left py-3 px-4">Type</th>
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-800">
                        {app.firstName} {app.lastName}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{app.jobPosition}</td>
                    <td className="py-3 px-4 text-slate-600">{app.jobType}</td>
                    <td className="py-3 px-4 text-slate-500 text-sm">
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(app.status)}`}>
                        {getStatusIcon(app.status)}
                        <span className="capitalize">{app.status}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => setViewingApp(app)}
                        className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View/Edit Application Modal */}
      {viewingApp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-emerald-400 text-white py-3 px-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">Application Review</h2>
              <button 
                onClick={() => setViewingApp(null)}
                className="text-white hover:text-emerald-100 text-xl"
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
              
              <div className="border-t pt-4 mb-6">
                <h3 className="font-semibold text-slate-700 mb-2">About</h3>
                <p className="text-slate-600">{viewingApp.aboutMe}</p>
              </div>
              
              <div className="border-t pt-4">
                <h3 className="font-semibold text-slate-700 mb-3">Update Status</h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => handleStatusChange(viewingApp.id, 'processing')}
                    className={`px-4 py-2 rounded-md font-medium transition-colors ${
                      viewingApp.status === 'processing'
                        ? 'bg-yellow-500 text-white'
                        : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                    }`}
                  >
                    Processing
                  </button>
                  <button
                    onClick={() => handleStatusChange(viewingApp.id, 'approved')}
                    className={`px-4 py-2 rounded-md font-medium transition-colors ${
                      viewingApp.status === 'approved'
                        ? 'bg-green-500 text-white'
                        : 'bg-green-100 text-green-800 hover:bg-green-200'
                    }`}
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusChange(viewingApp.id, 'rejected')}
                    className={`px-4 py-2 rounded-md font-medium transition-colors ${
                      viewingApp.status === 'rejected'
                        ? 'bg-red-500 text-white'
                        : 'bg-red-100 text-red-800 hover:bg-red-200'
                    }`}
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
