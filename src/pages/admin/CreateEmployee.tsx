import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { jobPositions } from '../../data/seedData';
import { UserPlus, CheckCircle } from 'lucide-react';
import type { UserRole } from '../../types';
import { usePageSeo } from '../../hooks/usePageSeo';
import { PAGE_SEO } from '../../seo/pages';

export function CreateEmployee() {
  usePageSeo(PAGE_SEO.adminCreateEmployee);
  const { createEmployee } = useData();
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    middleName: '',
    username: '',
    email: '',
    role: 'employee' as UserRole,
    jobType: '',
    jobPosition: '',
    country: '',
    provinceState: '',
    city: '',
    street: '',
    postalId: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    createEmployee({
      ...formData,
      status: 'active',
      joinedAt: new Date().toISOString(),
    });

    setSuccess(true);
    
    setTimeout(() => {
      navigate('/admin/employees');
    }, 2000);
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Employee Created!</h1>
          <p className="text-slate-600">
            {formData.firstName} {formData.lastName} has been added to the system.
          </p>
          <p className="text-sm text-slate-500 mt-2">Redirecting to employee list...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-6">
      <h1 className="text-3xl font-bold text-emerald-800 mb-6 flex items-center gap-2">
        <UserPlus className="w-8 h-8" /> Create New Employee
      </h1>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
        {/* Personal Information */}
        <h2 className="text-lg font-semibold text-slate-700 mb-4 border-b pb-2">
          Personal Information
        </h2>
        
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-slate-700 font-medium mb-2">First Name *</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            />
          </div>
          <div>
            <label className="block text-slate-700 font-medium mb-2">Last Name *</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            />
          </div>
          <div>
            <label className="block text-slate-700 font-medium mb-2">Middle Name</label>
            <input
              type="text"
              name="middleName"
              value={formData.middleName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-slate-700 font-medium mb-2">Username *</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            />
          </div>
          <div>
            <label className="block text-slate-700 font-medium mb-2">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            />
          </div>
        </div>

        {/* Job Information */}
        <h2 className="text-lg font-semibold text-slate-700 mb-4 border-b pb-2">
          Job Information
        </h2>
        
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-slate-700 font-medium mb-2">Role *</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            >
              <option value="employee">Employee</option>
              <option value="admin">Admin</option>
              <option value="applicant">Applicant</option>
            </select>
          </div>
          <div>
            <label className="block text-slate-700 font-medium mb-2">Job Type *</label>
            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            >
              <option value="">Select Type</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Part-Time">Part-Time</option>
            </select>
          </div>
          <div>
            <label className="block text-slate-700 font-medium mb-2">Job Position *</label>
            <select
              name="jobPosition"
              value={formData.jobPosition}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            >
              <option value="">Select Position</option>
              {Object.entries(jobPositions).map(([department, positions]) => (
                <optgroup key={department} label={department}>
                  {positions.map((position) => (
                    <option key={position} value={position}>{position}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        {/* Address */}
        <h2 className="text-lg font-semibold text-slate-700 mb-4 border-b pb-2">
          Address
        </h2>
        
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-slate-700 font-medium mb-2">Country *</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            />
          </div>
          <div>
            <label className="block text-slate-700 font-medium mb-2">Province/State *</label>
            <input
              type="text"
              name="provinceState"
              value={formData.provinceState}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            />
          </div>
          <div>
            <label className="block text-slate-700 font-medium mb-2">City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            />
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-slate-700 font-medium mb-2">Street Address *</label>
            <input
              type="text"
              name="street"
              value={formData.street}
              onChange={handleChange}
              placeholder="House#./Building Name/Street"
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            />
          </div>
          <div>
            <label className="block text-slate-700 font-medium mb-2">Postal Code *</label>
            <input
              type="text"
              name="postalId"
              value={formData.postalId}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="btn-primary py-3 px-8 flex items-center gap-2"
          >
            <UserPlus className="w-5 h-5" /> Create Employee
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/employees')}
            className="py-3 px-8 text-slate-600 hover:bg-slate-100 rounded-md"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
