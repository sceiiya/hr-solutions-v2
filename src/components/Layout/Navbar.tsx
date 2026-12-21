import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, User } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <nav aria-label="Primary" className="bg-emerald-400 shadow-sm py-3 px-7 fixed top-0 w-full z-50" style={{ maxHeight: '60px' }}>
      <div className="flex justify-between items-center mx-4 md:mx-11">
        <Link to="/" className="text-2xl font-bold text-slate-50 no-underline">
          HR Solutions
        </Link>

        {/* Mobile menu button */}
        <button 
          className="md:hidden p-2 ring-1 ring-slate-50 rounded-md"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
        >
          {showMobileMenu ? (
            <X className="w-5 h-5 text-slate-50" />
          ) : (
            <Menu className="w-5 h-5 text-slate-50" />
          )}
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-4">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="font-bold text-slate-50 no-underline hover:text-emerald-100">
                Login
              </Link>
              <Link to="/register" className="font-bold text-slate-50 no-underline hover:text-emerald-100">
                Register
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 text-slate-100 font-bold"
              >
                {user?.username || user?.firstName}
                <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 py-2 w-48 bg-emerald-100 rounded-md shadow-lg ring-1 ring-emerald-600">
                  <div className="px-4 py-2 text-sm text-emerald-800 border-b border-emerald-200">
                    {user?.email}
                    <div className="text-xs text-emerald-600 capitalize">{user?.role}</div>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setShowDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-emerald-200"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile nav */}
      {showMobileMenu && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-emerald-400 py-4 px-7 shadow-lg">
          {!isAuthenticated ? (
            <div className="flex flex-col gap-3">
              <Link 
                to="/login" 
                className="font-bold text-slate-50 no-underline"
                onClick={() => setShowMobileMenu(false)}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="font-bold text-slate-50 no-underline"
                onClick={() => setShowMobileMenu(false)}
              >
                Register
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="text-slate-100 font-bold">{user?.email}</div>
              <button
                onClick={() => {
                  logout();
                  setShowMobileMenu(false);
                }}
                className="text-left font-bold text-red-200 hover:text-red-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
