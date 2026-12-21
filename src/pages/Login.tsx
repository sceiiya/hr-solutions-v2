import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Shield, Briefcase } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function Login() {
  usePageSeo(PAGE_SEO.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, loginAsDemo } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const success = await login(email, password);
    
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password. Try the demo accounts below!');
    }
    
    setIsLoading(false);
  };

  const handleDemoLogin = (role: 'employee' | 'admin' | 'applicant') => {
    loginAsDemo(role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-70px)] flex items-center justify-center py-8">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <h1 className="ps-4 py-3 font-bold text-xl text-slate-50 bg-emerald-400">
            Login
          </h1>
          
          <div className="p-6 bg-emerald-300 bg-opacity-10">
            <form onSubmit={handleSubmit}>
              {error && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
                  {error}
                </div>
              )}
              
              <div className="mb-4">
                <label htmlFor="email" className="block text-slate-700 font-medium mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="password" className="block text-slate-700 font-medium mb-2">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-slate-600 text-sm">Remember Me</span>
                </label>
              </div>
              
              <div className="flex items-center justify-center gap-4 mb-6">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-secondary disabled:opacity-50"
                >
                  {isLoading ? 'Logging in...' : 'Login'}
                </button>
                <Link to="/forgot-password" className="text-emerald-600 hover:text-emerald-700 text-sm">
                  Forgot Your Password?
                </Link>
              </div>
            </form>
            
            <div className="relative my-6">
              <hr className="border-slate-300" />
              <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-slate-500 text-sm">
                or try a demo account
              </span>
            </div>
            
            {/* Demo Login Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => handleDemoLogin('employee')}
                className="w-full flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-4 rounded-md transition-all"
              >
                <User className="w-5 h-5" />
                Demo Employee Login
              </button>
              
              <button
                onClick={() => handleDemoLogin('admin')}
                className="w-full flex items-center justify-center gap-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-4 rounded-md transition-all"
              >
                <Shield className="w-5 h-5" />
                Demo HR Admin Login
              </button>
              
              <button
                onClick={() => handleDemoLogin('applicant')}
                className="w-full flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 px-4 rounded-md transition-all"
              >
                <Briefcase className="w-5 h-5" />
                Demo Applicant Login
              </button>
            </div>
            
            <p className="text-center text-slate-600 mt-6">
              Don't have an account?{' '}
              <Link to="/register" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
