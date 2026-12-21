import { Link, Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useAuth } from '../../context/AuthContext';
import { RouteSeo } from '../RouteSeo';

export function AppLayout() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen hr-solutions-bg font-nunito flex flex-col">
      <RouteSeo />
      <header>
        <Navbar />
      </header>
      {isAuthenticated && <Sidebar />}
      <main className={`flex-1 pt-[70px] ${isAuthenticated ? 'ml-16 md:ml-[16.666667%]' : ''} px-4 pb-8`}>
        <Outlet />
      </main>
      <footer className={`${isAuthenticated ? 'ml-16 md:ml-[16.666667%]' : ''} px-4 py-4 text-center text-sm text-emerald-900`}>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-4 mb-2">
          <Link to="/" className="hover:text-emerald-700 no-underline">Home</Link>
          <Link to="/careers" className="hover:text-emerald-700 no-underline">Careers</Link>
          <Link to="/about" className="hover:text-emerald-700 no-underline">About</Link>
          {!isAuthenticated && (
            <>
              <Link to="/login" className="hover:text-emerald-700 no-underline">Login</Link>
              <Link to="/register" className="hover:text-emerald-700 no-underline">Register</Link>
            </>
          )}
        </nav>
        <p>© HR Solutions. Human Resource Information System.</p>
      </footer>
    </div>
  );
}
