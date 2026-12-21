import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useAuth } from '../../context/AuthContext';

export function AppLayout() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen hr-solutions-bg font-nunito">
      <Navbar />
      {isAuthenticated && <Sidebar />}
      <main className={`pt-[70px] ${isAuthenticated ? 'ml-16 md:ml-[16.666667%]' : ''} px-4 pb-8`}>
        <Outlet />
      </main>
    </div>
  );
}
