import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { DollarSign, TrendingUp, Calendar, Download } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function Payroll() {
  usePageSeo(PAGE_SEO.payroll);
  const { user } = useAuth();
  const { getPointsByUser } = useData();
  
  const points = getPointsByUser(user?.id || '');
  const pointsBonus = (points?.convertedPoints || 0) / 100;

  const mockPayrollData = [
    { period: 'January 2024', basePay: 2500, bonus: pointsBonus, deductions: 375, netPay: 2125 + pointsBonus },
    { period: 'December 2023', basePay: 2500, bonus: 0, deductions: 375, netPay: 2125 },
    { period: 'November 2023', basePay: 2500, bonus: 100, deductions: 375, netPay: 2225 },
    { period: 'October 2023', basePay: 2500, bonus: 0, deductions: 375, netPay: 2125 },
  ];

  return (
    <div className="max-w-4xl mx-auto py-6">
      <h1 className="text-3xl font-bold text-emerald-800 mb-6">Payroll</h1>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <div className="text-sm text-slate-500">Base Salary</div>
              <div className="text-2xl font-bold text-slate-800">$2,500.00</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-slate-500">Points Bonus</div>
              <div className="text-2xl font-bold text-purple-600">${pointsBonus.toFixed(2)}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-cyan-600" />
            </div>
            <div>
              <div className="text-sm text-slate-500">Pay Date</div>
              <div className="text-2xl font-bold text-slate-800">Jan 30</div>
            </div>
          </div>
        </div>
      </div>

      {/* Current Period Breakdown */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="bg-emerald-400 text-white py-3 px-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Current Period: January 2024</h2>
          <button className="flex items-center gap-1 text-sm bg-emerald-600 hover:bg-emerald-700 px-3 py-1 rounded">
            <Download className="w-4 h-4" /> Pay Slip
          </button>
        </div>
        
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-slate-700 mb-3">Earnings</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-600">Base Salary</span>
                  <span className="font-medium">$2,500.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Incentive Points Bonus</span>
                  <span className="font-medium text-emerald-600">+${pointsBonus.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="font-semibold text-slate-700">Gross Pay</span>
                  <span className="font-bold">${(2500 + pointsBonus).toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-slate-700 mb-3">Deductions</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-600">Tax</span>
                  <span className="font-medium text-red-600">-$250.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Social Security</span>
                  <span className="font-medium text-red-600">-$75.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Health Insurance</span>
                  <span className="font-medium text-red-600">-$50.00</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="font-semibold text-slate-700">Total Deductions</span>
                  <span className="font-bold text-red-600">-$375.00</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-slate-800">Net Pay</span>
              <span className="text-3xl font-bold text-emerald-600">
                ${(2500 + pointsBonus - 375).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Payroll History */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-emerald-400 text-white py-3 px-4">
          <h2 className="text-lg font-bold">Payroll History</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left py-3 px-4 text-slate-600 font-medium">Period</th>
                <th className="text-right py-3 px-4 text-slate-600 font-medium">Base Pay</th>
                <th className="text-right py-3 px-4 text-slate-600 font-medium">Bonus</th>
                <th className="text-right py-3 px-4 text-slate-600 font-medium">Deductions</th>
                <th className="text-right py-3 px-4 text-slate-600 font-medium">Net Pay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockPayrollData.map((record, index) => (
                <tr key={index} className="hover:bg-slate-50">
                  <td className="py-3 px-4 text-slate-800 font-medium">{record.period}</td>
                  <td className="py-3 px-4 text-slate-600 text-right">${record.basePay.toFixed(2)}</td>
                  <td className="py-3 px-4 text-emerald-600 text-right">+${record.bonus.toFixed(2)}</td>
                  <td className="py-3 px-4 text-red-600 text-right">-${record.deductions.toFixed(2)}</td>
                  <td className="py-3 px-4 text-slate-800 font-bold text-right">${record.netPay.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-center text-slate-500 text-sm mt-4">
        * This is a demo feature. Actual payroll data requires backend integration.
      </p>
    </div>
  );
}
