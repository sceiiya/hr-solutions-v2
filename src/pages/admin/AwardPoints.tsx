import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Award, CheckCircle, AlertCircle } from 'lucide-react';
import { usePageSeo } from '../../hooks/usePageSeo';
import { PAGE_SEO } from '../../seo/pages';

export function AwardPoints() {
  usePageSeo(PAGE_SEO.adminAwardPoints);
  const { getEmployees, awardPoints, getPointsByUser } = useData();
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [points, setPoints] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const employees = getEmployees().filter(e => e.role === 'employee');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedEmployee || !points || parseInt(points) <= 0) {
      setMessage({ type: 'error', text: 'Please select an employee and enter valid points.' });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    const success = awardPoints(selectedEmployee, parseInt(points), description);
    
    if (success) {
      const emp = employees.find(e => e.id === selectedEmployee);
      setMessage({ 
        type: 'success', 
        text: `Successfully awarded ${points} points to ${emp?.firstName} ${emp?.lastName}!` 
      });
      setSelectedEmployee('');
      setPoints('');
      setDescription('');
    } else {
      setMessage({ type: 'error', text: 'Failed to award points. Please try again.' });
    }
    
    setTimeout(() => setMessage(null), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto py-6">
      <h1 className="text-3xl font-bold text-emerald-800 mb-6">Award Incentive Points</h1>

      {/* Message Display */}
      {message && (
        <div className={`mb-6 p-4 rounded-lg flex items-center gap-2 ${
          message.type === 'success' 
            ? 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-600' 
            : 'bg-red-100 text-red-800 ring-1 ring-red-600'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <AlertCircle className="w-5 h-5" />
          )}
          {message.text}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-emerald-400 text-white py-3 px-4 flex items-center gap-2">
          <Award className="w-5 h-5" />
          <h2 className="text-lg font-bold">Award Points to Employee</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4">
            <label className="block text-slate-700 font-medium mb-2">
              Select Employee
            </label>
            <select
              value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            >
              <option value="">Choose an employee...</option>
              {employees.map((emp) => {
                const empPoints = getPointsByUser(emp.id);
                return (
                  <option key={emp.id} value={emp.id}>
                    {emp.firstName} {emp.lastName} - {emp.jobPosition || 'No Position'} 
                    ({empPoints?.totalPoints || 0} points)
                  </option>
                );
              })}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-slate-700 font-medium mb-2">
              Points to Award
            </label>
            <input
              type="number"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              min="1"
              placeholder="Enter points (e.g., 255)"
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-slate-700 font-medium mb-2">
              Description / Reason
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Why are you awarding these points? (e.g., Completed quarterly goals, Perfect attendance)"
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full md:w-auto btn-primary py-3 px-8 flex items-center justify-center gap-2"
          >
            <Award className="w-5 h-5" /> Award Points
          </button>
        </form>
      </div>

      {/* Quick Stats */}
      <div className="mt-8">
        <h3 className="text-xl font-bold text-emerald-800 mb-4">Employee Points Overview</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {employees.map((emp) => {
            const empPoints = getPointsByUser(emp.id);
            return (
              <div key={emp.id} className="bg-white rounded-lg shadow p-4">
                <div className="font-medium text-slate-800">
                  {emp.firstName} {emp.lastName}
                </div>
                <div className="text-sm text-slate-500 mb-2">{emp.jobPosition || 'No Position'}</div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Total Points:</span>
                  <span className="font-bold text-emerald-600">{empPoints?.totalPoints || 0}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Unused:</span>
                  <span className="font-medium text-slate-700">{empPoints?.unusedPoints || 0}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
