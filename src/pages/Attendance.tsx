import { useState } from 'react';
import { Clock, CheckCircle, Calendar, TrendingUp } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function Attendance() {
  usePageSeo(PAGE_SEO.attendance);
  const [checkedIn, setCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<Date | null>(null);

  const handleCheckIn = () => {
    setCheckedIn(true);
    setCheckInTime(new Date());
  };

  const handleCheckOut = () => {
    setCheckedIn(false);
    setCheckInTime(null);
  };

  const mockAttendanceHistory = [
    { date: '2024-01-20', checkIn: '08:55 AM', checkOut: '05:30 PM', status: 'On Time' },
    { date: '2024-01-19', checkIn: '08:50 AM', checkOut: '05:15 PM', status: 'On Time' },
    { date: '2024-01-18', checkIn: '09:10 AM', checkOut: '06:00 PM', status: 'Late' },
    { date: '2024-01-17', checkIn: '08:45 AM', checkOut: '05:30 PM', status: 'On Time' },
    { date: '2024-01-16', checkIn: '08:30 AM', checkOut: '05:00 PM', status: 'On Time' },
  ];

  return (
    <div className="max-w-4xl mx-auto py-6">
      <h1 className="text-3xl font-bold text-emerald-800 mb-6">Attendance</h1>

      {/* Check In/Out Card */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="text-center">
          <div className="text-4xl font-bold text-slate-800 mb-2">
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="text-slate-500 mb-6">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>

          {!checkedIn ? (
            <button
              onClick={handleCheckIn}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all flex items-center gap-2 mx-auto"
            >
              <Clock className="w-6 h-6" /> Check In
            </button>
          ) : (
            <div>
              <div className="flex items-center justify-center gap-2 text-emerald-600 mb-4">
                <CheckCircle className="w-6 h-6" />
                <span className="font-medium">
                  Checked in at {checkInTime?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <button
                onClick={handleCheckOut}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all flex items-center gap-2 mx-auto"
              >
                <Clock className="w-6 h-6" /> Check Out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
            <Calendar className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-800">22</div>
            <div className="text-sm text-slate-500">Days Present</div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-800">2</div>
            <div className="text-sm text-slate-500">Late Arrivals</div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-800">91%</div>
            <div className="text-sm text-slate-500">Attendance Rate</div>
          </div>
        </div>
      </div>

      {/* History */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-emerald-400 text-white py-3 px-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Calendar className="w-5 h-5" /> Recent Attendance History
          </h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left py-3 px-4 text-slate-600 font-medium">Date</th>
                <th className="text-left py-3 px-4 text-slate-600 font-medium">Check In</th>
                <th className="text-left py-3 px-4 text-slate-600 font-medium">Check Out</th>
                <th className="text-left py-3 px-4 text-slate-600 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockAttendanceHistory.map((record, index) => (
                <tr key={index} className="hover:bg-slate-50">
                  <td className="py-3 px-4 text-slate-800">{record.date}</td>
                  <td className="py-3 px-4 text-slate-600">{record.checkIn}</td>
                  <td className="py-3 px-4 text-slate-600">{record.checkOut}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      record.status === 'On Time' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-center text-slate-500 text-sm mt-4">
        * This is a demo feature. Actual attendance tracking requires backend integration.
      </p>
    </div>
  );
}
