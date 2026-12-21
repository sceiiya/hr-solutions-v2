import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { jobPositions } from '../data/seedData';
import type { JobOpening } from '../types';
import { CheckCircle } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function Apply() {
  usePageSeo(PAGE_SEO.apply);
  const { user } = useAuth();
  const { submitApplication } = useData();
  const navigate = useNavigate();
  const location = useLocation();
  
  const preselectedJob = location.state?.selectedJob as JobOpening | undefined;
  
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    middleName: user?.middleName || '',
    country: user?.country || '',
    provinceState: user?.provinceState || '',
    city: user?.city || '',
    street: user?.street || '',
    postalId: user?.postalId || '',
    jobType: preselectedJob?.type || '',
    jobPosition: preselectedJob?.title || '',
    highestEd: '',
    highestEdAttended: '',
    lastOccupation: '',
    lastOccupationAttended: '',
    aboutMe: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;

    submitApplication({
      employeeId: user.id,
      firstName: formData.firstName,
      lastName: formData.lastName,
      middleName: formData.middleName,
      jobPosition: formData.jobPosition,
      jobType: formData.jobType,
      country: formData.country,
      city: formData.city,
      provinceState: formData.provinceState,
      street: formData.street,
      postalId: formData.postalId,
      highestEd: formData.highestEd,
      highestEdAttended: formData.highestEdAttended,
      lastOccupation: formData.lastOccupation,
      lastOccupationAttended: formData.lastOccupationAttended,
      aboutMe: formData.aboutMe,
    });

    setSuccess(true);
    
    setTimeout(() => {
      navigate('/application-status');
    }, 2000);
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Application Submitted!</h1>
          <p className="text-slate-600 mb-4">
            Thank you for trusting us here in HR Solutions. We've received your application and will review it shortly.
          </p>
          <p className="text-sm text-slate-500">Redirecting to your application status...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-6">
      <h1 className="text-3xl font-bold text-emerald-800 mb-6">Job Application</h1>
      
      <form onSubmit={handleSubmit} className="bg-slate-400 bg-opacity-60 rounded-lg p-6">
        {/* Full Name */}
        <label className="block text-slate-800 font-medium mb-2">Full Name</label>
        <div className="grid md:grid-cols-3 gap-2 mb-4">
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="First Name"
            className="input-field w-full"
            required
          />
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            className="input-field w-full"
            required
          />
          <input
            type="text"
            name="middleName"
            value={formData.middleName}
            onChange={handleChange}
            placeholder="Middle Name"
            className="input-field w-full"
          />
        </div>

        {/* Current Place */}
        <label className="block text-slate-800 font-medium mb-2">Current Place</label>
        <div className="grid md:grid-cols-3 gap-2 mb-4">
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleChange}
            placeholder="Country"
            className="input-field w-full"
            required
          />
          <input
            type="text"
            name="provinceState"
            value={formData.provinceState}
            onChange={handleChange}
            placeholder="Province/State"
            className="input-field w-full"
            required
          />
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="City"
            className="input-field w-full"
            required
          />
        </div>
        
        <div className="grid md:grid-cols-2 gap-2 mb-4">
          <input
            type="text"
            name="street"
            value={formData.street}
            onChange={handleChange}
            placeholder="House#./Building Name/Street"
            className="input-field w-full"
            required
          />
          <input
            type="text"
            name="postalId"
            value={formData.postalId}
            onChange={handleChange}
            placeholder="Postal Code"
            className="input-field w-full"
            required
          />
        </div>

        {/* Applying For */}
        <div className="bg-slate-300 shadow-md rounded-md py-2 px-4 text-center mb-4">
          <span className="font-medium">Applying for</span>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-slate-800 font-medium mb-2">Job Type</label>
            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              className="input-field w-full"
              required
            >
              <option value="" disabled>Select Time</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Full-Time">Full-Time</option>
            </select>
          </div>
          
          <div>
            <label className="block text-slate-800 font-medium mb-2">Job Position</label>
            <select
              name="jobPosition"
              value={formData.jobPosition}
              onChange={handleChange}
              className="input-field w-full"
              required
            >
              <option value="" disabled>Select Position</option>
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

        {/* Educational Background */}
        <div className="bg-slate-300 shadow-md rounded-md py-2 px-4 text-center mb-4">
          <span className="font-medium">Educational Background</span>
        </div>
        
        <div className="grid md:grid-cols-2 gap-2 mb-4">
          <input
            type="text"
            name="highestEd"
            value={formData.highestEd}
            onChange={handleChange}
            placeholder="Highest Educational Attainment"
            className="input-field w-full"
            required
          />
          <input
            type="text"
            name="highestEdAttended"
            value={formData.highestEdAttended}
            onChange={handleChange}
            placeholder="Place Studied"
            className="input-field w-full"
            required
          />
        </div>

        {/* Occupational Background */}
        <div className="bg-slate-300 shadow-md rounded-md py-2 px-4 text-center mb-4">
          <span className="font-medium">Occupational Background</span>
        </div>
        
        <div className="grid md:grid-cols-2 gap-2 mb-4">
          <input
            type="text"
            name="lastOccupation"
            value={formData.lastOccupation}
            onChange={handleChange}
            placeholder="Last Occupation"
            className="input-field w-full"
            required
          />
          <input
            type="text"
            name="lastOccupationAttended"
            value={formData.lastOccupationAttended}
            onChange={handleChange}
            placeholder="Place Occupation Attended"
            className="input-field w-full"
            required
          />
        </div>

        {/* About You */}
        <div className="bg-slate-300 shadow-md rounded-md py-2 px-4 text-center mb-4">
          <span className="font-medium">About you</span>
        </div>
        
        <div className="mb-6">
          <textarea
            name="aboutMe"
            value={formData.aboutMe}
            onChange={handleChange}
            placeholder="Tell us more about yourself"
            rows={4}
            maxLength={255}
            className="input-field w-full h-auto resize-none"
            required
          />
          <div className="text-right text-sm text-slate-500 mt-1">
            {formData.aboutMe.length}/255 characters
          </div>
        </div>

        <button
          type="submit"
          className="btn-primary w-full md:w-auto mx-auto block py-3 px-8"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
}
