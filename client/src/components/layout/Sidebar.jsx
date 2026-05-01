import { NavLink } from 'react-router-dom';
import { Briefcase, CheckSquare, LayoutDashboard, PanelLeftClose, PanelLeftOpen, Settings, Sparkles, Users } from 'lucide-react';
import { cn } from '../../utils/cn';

const navItems = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Projects', to: '/projects', icon: Briefcase },
  { label: 'Tasks', to: '/tasks', icon: CheckSquare },
  { label: 'Team', icon: Users },
];

const Sidebar = ({ open, setOpen }) => {
  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm transition-opacity lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setOpen(false)}
      />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex h-screen w-72 flex-col bg-white/85 p-5 shadow-[18px_0_50px_rgba(15,23,42,0.06)] backdrop-blur transition-transform duration-300 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-600/25">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">Ethara</p>
              <h1 className="text-xl font-bold text-slate-950">Workspace</h1>
            </div>
          </div>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 transition-colors hover:bg-slate-100 lg:hidden"
            title="Toggle sidebar"
          >
            {open ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
          </button>
        </div>
        <nav className="space-y-1.5">
          {navItems.map((item) => (
            item.to ? (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold transition-colors',
                    isActive ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-950',
                  )
                }
              >
                <item.icon size={17} />
                <span>{item.label}</span>
              </NavLink>
            ) : (
              <div key={item.label} className="flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold text-slate-500">
                <item.icon size={17} />
                <span>{item.label}</span>
              </div>
            )
          ))}
        </nav>
        <div className="mt-auto rounded-[1.35rem] bg-slate-950 p-4 text-white shadow-xl shadow-slate-900/15">
          <div className="mb-3 grid h-9 w-9 place-items-center rounded-full bg-white/10">
            <Settings size={17} />
          </div>
          <p className="text-sm font-semibold">Team operations</p>
          <p className="mt-1 text-xs leading-5 text-slate-300">Plan projects, assign work, and keep momentum visible.</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
