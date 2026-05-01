import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, ListTodo, Play, Plus, Sparkles, TriangleAlert } from 'lucide-react';
import { taskService } from '../services/api';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Loader from '../components/ui/Loader';
import Button from '../components/ui/Button';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0
  });
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await taskService.getTasks();
        if (res.success) {
          const tasks = res.data;
          const today = new Date();
          
          const completed = tasks.filter(t => t.status === 'done').length;
          const pending = tasks.filter(t => t.status !== 'done').length;
          const overdue = tasks.filter(t => 
            t.status !== 'done' && new Date(t.dueDate) < today
          ).length;

          setStats({
            total: tasks.length,
            completed,
            pending,
            overdue
          });
          setRecentTasks(tasks.slice(0, 5));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="flex h-[60vh] items-center justify-center">
      <Loader size="lg" />
    </div>
  );

  const categories = ['All work', 'Design', 'Development', 'Operations'];

  const statCards = [
    { name: 'Total tasks', value: stats.total, icon: ListTodo, color: 'text-violet-600', bg: 'bg-violet-100', category: 'Portfolio' },
    { name: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100', category: 'Shipped' },
    { name: 'Pending', value: stats.pending, icon: Clock3, color: 'text-amber-600', bg: 'bg-amber-100', category: 'In queue' },
    { name: 'Overdue', value: stats.overdue, icon: TriangleAlert, color: 'text-rose-600', bg: 'bg-rose-100', category: 'Needs focus' },
  ];

  const taskCards = recentTasks.slice(0, 6).map((task) => ({
    id: task._id,
    title: task.title,
    subtitle: task.projectId?.name || 'General',
    assignee: task.assignedTo?.name || 'Unassigned',
    status: task.status,
  }));

  const completionRate = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-[1.6rem] bg-violet-600 p-6 text-white shadow-[0_24px_70px_rgba(109,40,217,0.22)] sm:p-8">
        <div className="absolute right-8 top-6 hidden h-36 w-36 rounded-full border border-white/20 lg:block" />
        <div className="absolute -right-8 bottom-2 hidden h-44 w-44 rounded-full bg-white/10 lg:block" />
        <div className="relative max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-violet-50">
            <Sparkles size={14} /> Team task manager
          </div>
          <h1 className="max-w-xl text-3xl font-extrabold leading-tight sm:text-4xl">
            Manage projects with a calm, modern workspace
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-violet-100">
            Track priorities, ownership, and delivery health from one focused dashboard.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/projects">
              <Button className="rounded-full bg-white px-4 text-violet-700 shadow-none hover:bg-violet-50" size="sm">
                Create task <Plus size={15} />
              </Button>
            </Link>
            <Button variant="secondary" className="rounded-full border-white/25 bg-white/10 text-white hover:bg-white/15" size="sm">
              View workflow <ArrowRight size={15} />
            </Button>
          </div>
        </div>
        <div className="relative mt-7 grid gap-3 sm:grid-cols-3">
          {[
            ['Completion', `${completionRate}%`],
            ['Open work', stats.pending],
            ['Today focus', stats.overdue || stats.pending],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white/14 p-4 backdrop-blur">
              <p className="text-xs font-medium text-violet-100">{label}</p>
              <p className="mt-1 text-2xl font-bold">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {categories.map((item) => (
          <button
            key={item}
            className="rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-500 shadow-sm shadow-slate-200/80 transition-colors hover:bg-slate-950 hover:text-white"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-4">
        {statCards.map((card) => (
          <Card key={card.name} hover className="p-4">
            <div className="flex items-center justify-between">
              <div className={`grid h-11 w-11 place-items-center rounded-2xl ${card.bg}`}>
                <card.icon className={card.color} size={19} />
              </div>
              <Badge variant="info" className="border-violet-100 bg-violet-50 text-violet-600">{card.category}</Badge>
            </div>
            <p className="mt-5 text-3xl font-extrabold text-slate-950">{card.value}</p>
            <p className="mt-1 text-sm font-medium text-slate-500">{card.name}</p>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Recent tasks</h2>
          <p className="text-sm text-slate-500">Latest work moving across your team</p>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-950 hover:text-white" title="Open recent tasks">
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {taskCards.map((card) => (
          <Card key={card.id} hover className="overflow-hidden p-0">
            <div className="h-28 bg-gradient-to-br from-slate-900 via-violet-700 to-cyan-500 p-4 text-white">
              <div className="flex items-center justify-between">
                <Badge className="border-white/20 bg-white/15 text-white">{card.subtitle}</Badge>
                <button className="grid h-8 w-8 place-items-center rounded-full bg-white/15" title="Start task">
                  <Play size={14} fill="currentColor" />
                </button>
              </div>
            </div>
            <div className="p-4">
              <h3 className="line-clamp-2 min-h-12 text-base font-bold leading-6 text-slate-950">{card.title}</h3>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-violet-600" />
              </div>
              <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar name={card.assignee} size="sm" />
                <span className="text-sm font-semibold text-slate-700">{card.assignee}</span>
              </div>
              <Badge variant={card.status === 'done' ? 'success' : card.status === 'in-progress' ? 'warning' : 'default'}>
                {card.status === 'in-progress' ? 'In Progress' : card.status}
              </Badge>
              </div>
            </div>
          </Card>
        ))}
        {taskCards.length === 0 && (
          <Card className="xl:col-span-3">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-100 text-cyan-700">
                <CalendarDays size={18} />
              </div>
              <div>
                <p className="font-semibold text-slate-950">No task cards available yet.</p>
                <p className="text-sm text-slate-500">Create your first task to populate this dashboard.</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
