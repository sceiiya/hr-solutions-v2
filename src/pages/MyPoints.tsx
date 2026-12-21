import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Award, TrendingUp, TrendingDown, DollarSign, CheckCircle, AlertCircle } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function MyPoints() {
  const { user } = useAuth();
  const { getPointsByUser, claimTaskPoints, convertPoints, getActivitiesByUser } = useData();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  usePageSeo(PAGE_SEO.myPoints);

  if (!user) return null;

  const points = getPointsByUser(user.id);
  const activities = getActivitiesByUser(user.id);

  const handleClaimPoints = () => {
    const success = claimTaskPoints(user.id);
    if (success) {
      setMessage({ type: 'success', text: 'Task Points Added! +255 points' });
    } else {
      setMessage({ type: 'error', text: 'Failed to add points' });
    }
    setTimeout(() => setMessage(null), 3000);
  };

  const handleConvertPoints = () => {
    const result = convertPoints(user.id);
    setMessage({ 
      type: result.success ? 'success' : 'error', 
      text: result.message 
    });
    setTimeout(() => setMessage(null), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto py-6">
      <h1 className="text-3xl font-bold text-emerald-800 mb-6">My Incentive Points</h1>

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

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <button
          onClick={handleClaimPoints}
          className="flex-1 bg-emerald-800 hover:bg-emerald-700 text-slate-50 font-semibold py-3 px-6 rounded-md transition-colors"
        >
          Done Task (Claim Points)
        </button>
        <button
          onClick={handleConvertPoints}
          className="flex-1 bg-emerald-800 hover:bg-emerald-700 text-slate-50 font-semibold py-3 px-6 rounded-md transition-colors"
        >
          Convert Points
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="stat-card">
          <div className="text-slate-50 mb-2">Total Points</div>
          <div className="text-3xl font-bold text-white">{points?.totalPoints || 0}</div>
        </div>
        <div className="stat-card">
          <div className="text-slate-50 mb-2">Unused Points</div>
          <div className="text-3xl font-bold text-white">{points?.unusedPoints || 0}</div>
        </div>
        <div className="stat-card">
          <div className="text-slate-50 mb-2">Converted Points</div>
          <div className="text-3xl font-bold text-white">{points?.convertedPoints || 0}</div>
        </div>
      </div>

      {/* Payroll Bonus */}
      <div className="bg-emerald-500 bg-opacity-80 rounded-lg p-6 text-center mb-8">
        <div className="flex items-center justify-center gap-2 text-slate-50 font-semibold mb-2">
          <DollarSign className="w-5 h-5" />
          To be added next payroll
        </div>
        <div className="text-4xl font-bold text-white">
          ${((points?.convertedPoints || 0) / 100).toFixed(2)}
        </div>
        <div className="text-sm text-emerald-100 mt-2">
          1 point = $0.01 | Minimum 500 points to convert
        </div>
      </div>

      {/* Activity Log */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-emerald-400 text-white py-3 px-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Award className="w-5 h-5" />
            Points Activity
          </h2>
        </div>
        
        {activities.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No activity yet. Start completing tasks to earn points!
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {activities.map((activity) => (
              <div key={activity.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                <div className="flex items-center gap-3">
                  {activity.type === 'earned' ? (
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <TrendingDown className="w-5 h-5 text-blue-600" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-slate-800">{activity.description}</p>
                    <p className="text-sm text-slate-500">
                      {new Date(activity.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className={`font-bold text-lg ${
                  activity.type === 'earned' ? 'text-green-600' : 'text-blue-600'
                }`}>
                  {activity.type === 'earned' ? '+' : ''}{activity.points}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
