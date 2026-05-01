import { LogOut, Menu } from 'lucide-react';
import Button from '../ui/Button';

const Navbar = ({ title, user, onLogout, onOpenSidebar }) => {
  return (
    <header className="sticky top-0 z-20 mb-6 flex h-16 items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={16} />
        </button>
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
          <p className="text-xs text-slate-500">{user?.email}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-sm font-semibold text-slate-700">
          {user?.name?.charAt(0)?.toUpperCase() || 'U'}
        </div>
        <Button variant="secondary" size="sm" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100" onClick={onLogout}>
          <LogOut size={14} />
          Logout
        </Button>
      </div>
    </header>
  );
};

export default Navbar;
