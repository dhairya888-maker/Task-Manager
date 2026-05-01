import { Bell, LogOut, Menu, Search } from 'lucide-react';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';

const Header = ({ title, user, onOpenSidebar, onLogout }) => {
  return (
    <header className="mb-5 flex items-center justify-between rounded-[1.5rem] border border-white/80 bg-white/85 p-3 shadow-[0_18px_45px_rgba(15,23,42,0.06)] backdrop-blur sm:p-4">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
        >
          <Menu size={16} />
        </button>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Overview</p>
          <p className="text-xl font-bold text-slate-950">{title}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search tasks, projects..."
            className="w-64 rounded-full border border-slate-100 bg-slate-50 py-2.5 pl-9 pr-4 text-sm text-slate-700 outline-none ring-violet-500/15 transition-all focus:bg-white focus:ring-4"
          />
        </div>
        <button className="rounded-full border border-slate-100 bg-slate-50 p-2.5 text-slate-600 transition-colors hover:bg-white" title="Notifications">
          <Bell size={16} />
        </button>
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
          <p className="text-xs text-slate-500">{user?.email}</p>
        </div>
        <Avatar name={user?.name} />
        <Button size="sm" variant="secondary" className="hidden rounded-full border-slate-200 bg-white text-slate-700 hover:bg-slate-50 md:inline-flex" onClick={onLogout}>
          <LogOut size={14} /> Logout
        </Button>
      </div>
    </header>
  );
};

export default Header;
