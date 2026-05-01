import { useMemo, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import Header from './layout/Header';
import RightPanel from './layout/RightPanel';
import Sidebar from './layout/Sidebar';
import { useAuth } from '../context/AuthContext';
import Loader from './ui/Loader';

const Layout = () => {
  const { user, loading, logout } = useAuth();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const pageTitle = useMemo(() => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path.startsWith('/projects')) return 'Projects';
    if (path.startsWith('/tasks')) return 'Tasks';
    return 'Overview';
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#eef3f8] text-slate-950">
      <Sidebar open={isSidebarOpen} setOpen={setIsSidebarOpen} />
      <div className="lg:pl-72">
        <main className="mx-auto max-w-[1500px] p-3 sm:p-5 lg:p-7">
          <Header
            title={pageTitle}
            user={user}
            onLogout={logout}
            onOpenSidebar={() => setIsSidebarOpen(true)}
          />
          <div className="flex gap-5">
            <div className="min-w-0 flex-1">
              <Outlet />
            </div>
            <RightPanel user={user} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
