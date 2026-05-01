import Avatar from '../ui/Avatar';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Plus, TrendingUp } from 'lucide-react';

const team = ['Ava', 'Noah', 'Mia'];

const barHeights = ['h-16', 'h-24', 'h-12', 'h-20', 'h-28', 'h-14'];

const RightPanel = ({ user }) => {
  return (
    <aside className="hidden w-80 shrink-0 flex-col gap-5 xl:flex">
      <Card className="text-center">
        <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-violet-50">
          <div className="grid h-20 w-20 place-items-center rounded-full border-4 border-violet-500 bg-white">
            <Avatar name={user?.name} size="lg" className="h-14 w-14 text-lg" />
          </div>
        </div>
        <div className="mt-4">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Good morning</p>
          <h3 className="text-lg font-bold text-slate-950">{user?.name || 'User'}</h3>
          <p className="mt-1 text-xs text-slate-500">Your workspace is ready for today.</p>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-bold text-slate-950">Weekly Activity</h4>
            <p className="text-xs text-slate-500">Team throughput</p>
          </div>
          <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-emerald-700">
            <TrendingUp size={17} />
          </div>
        </div>
        <div className="mt-5 flex h-32 items-end gap-2 rounded-2xl bg-slate-50 p-3">
          {barHeights.map((height, index) => (
            <div
              key={`${height}-${index}`}
              className={`flex-1 rounded-t-xl ${index % 2 ? 'bg-violet-600' : 'bg-violet-200'} ${height}`}
            />
          ))}
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-950">Team</h4>
          <button className="grid h-8 w-8 place-items-center rounded-full border border-slate-100 text-violet-600 transition-colors hover:bg-violet-50" title="Add team member">
            <Plus size={16} />
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {team.map((member) => (
            <div key={member} className="flex items-center justify-between rounded-2xl bg-slate-50 p-2">
              <div className="flex items-center gap-2">
                <Avatar name={member} size="sm" />
                <div>
                  <span className="block text-sm font-semibold text-slate-800">{member}</span>
                  <span className="block text-xs text-slate-400">Collaborator</span>
                </div>
              </div>
              <Button size="sm" variant="secondary" className="h-8 rounded-full border-slate-200 bg-white px-3 text-slate-700 hover:bg-slate-100">
                View
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </aside>
  );
};

export default RightPanel;
