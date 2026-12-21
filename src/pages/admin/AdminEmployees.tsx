import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Users, Edit, Trash2, UserPlus, Eye } from 'lucide-react';
import type { User } from '../../types';
import { usePageSeo } from '../../hooks/usePageSeo';
import { PAGE_SEO } from '../../seo/pages';

export function AdminEmployees() {
  usePageSeo(PAGE_SEO.adminEmployees);
  const { getEmployees, archiveEmployee, getPointsByUser } = useData();
  const [viewingEmployee, setViewingEmployee] = useState<User | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const employees = getEmployees();

  const handleArchive = (id: string) => {
    archiveEmployee(id);
    setConfirmDelete(null);
  };

  return (
    <div className="max-w-6xl mx-auto py-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-emerald-800">Employee Management</h1>
        
        <Link
          to="/admin/create-employee"
          className="inline-flex items-center gap-2 btn-primary"
        >
          <UserPlus className="w-5 h-5" /> Add Employee
        </Link>
      </div>

      {employees.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">No Employees</h3>
          <p className="text-slate-500 mb-4">Start by adding your first employee.</p>
          <Link to="/admin/create-employee" className="btn-primary inline-flex items-center gap-2">
            <UserPlus className="w-5 h-5" /> Add Employee
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-emerald-400 text-white">
                <tr>
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Position</th>
                  <th className="text-left py-3 px-4">Type</th>
                  <th className="text-left py-3 px-4">Role</th>
                  <th className="text-left py-3 px-4">Points</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {employees.map((emp) => {
                  const empPoints = getPointsByUser(emp.id);
                  return (
                    <tr key={emp.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-800">
                          {emp.firstName} {emp.lastName}
                        </div>
                        <div className="text-sm text-slate-500">@{emp.username}</div>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{emp.email}</td>
                      <td className="py-3 px-4 text-slate-600">{emp.jobPosition || '-'}</td>
                      <td className="py-3 px-4 text-slate-600">{emp.jobType || '-'}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                          emp.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                          emp.role === 'employee' ? 'bg-emerald-100 text-emerald-800' :
                          'bg-cyan-100 text-cyan-800'
                        }`}>
                          {emp.role}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {empPoints?.totalPoints || 0}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setViewingEmployee(emp)}
                            className="text-emerald-600 hover:text-emerald-700 p-1"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setViewingEmployee(emp)}
                            className="text-blue-600 hover:text-blue-700 p-1"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setConfirmDelete(emp.id)}
                            className="text-red-600 hover:text-red-700 p-1"
                            title="Archive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Employee Modal */}
      {viewingEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full">
            <div className="bg-emerald-400 text-white py-3 px-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">Employee Details</h2>
              <button 
                onClick={() => setViewingEmployee(null)}
                className="text-white hover:text-emerald-100 text-xl"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-500">Full Name</label>
                  <p className="font-medium text-slate-800">
                    {viewingEmployee.firstName} {viewingEmployee.middleName} {viewingEmployee.lastName}
                  </p>
                </div>
                <div>
                  <label className="block text-sm text-slate-500">Username</label>
                  <p className="font-medium text-slate-800">@{viewingEmployee.username}</p>
                </div>
                <div>
                  <label className="block text-sm text-slate-500">Email</label>
                  <p className="font-medium text-slate-800">{viewingEmployee.email}</p>
                </div>
                <div>
                  <label className="block text-sm text-slate-500">Role</label>
                  <p className="font-medium text-slate-800 capitalize">{viewingEmployee.role}</p>
                </div>
                <div>
                  <label className="block text-sm text-slate-500">Position</label>
                  <p className="font-medium text-slate-800">{viewingEmployee.jobPosition || '-'}</p>
                </div>
                <div>
                  <label className="block text-sm text-slate-500">Job Type</label>
                  <p className="font-medium text-slate-800">{viewingEmployee.jobType || '-'}</p>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm text-slate-500">Location</label>
                  <p className="font-medium text-slate-800">
                    {viewingEmployee.street && `${viewingEmployee.street}, `}
                    {viewingEmployee.city && `${viewingEmployee.city}, `}
                    {viewingEmployee.provinceState && `${viewingEmployee.provinceState}, `}
                    {viewingEmployee.country || '-'}
                  </p>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setViewingEmployee(null)}
                  className="btn-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Confirm Archive</h3>
            <p className="text-slate-600 mb-6">
              Are you sure you want to archive this employee? This action will deactivate their account and points.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={() => handleArchive(confirmDelete)}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md"
              >
                Archive
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
