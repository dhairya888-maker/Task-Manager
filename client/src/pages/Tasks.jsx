import { useState, useEffect } from 'react';
import { taskService } from '../services/api';
import { Calendar, Search } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Loader from '../components/ui/Loader';
import { cn } from '../utils/cn';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const fetchTasks = async () => {
    try {
      const res = await taskService.getTasks();
      if (res.success) {
        setTasks(res.data);
        setFilteredTasks(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    let result = tasks;
    if (filter !== 'all') {
      result = result.filter(t => t.status === filter);
    }
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(searchLower) ||
        t.description.toLowerCase().includes(searchLower) ||
        t.projectId?.name.toLowerCase().includes(searchLower)
      );
    }
    setFilteredTasks(result);
  }, [filter, search, tasks]);

  const updateTaskStatus = async (taskId, status) => {
    try {
      const res = await taskService.updateTask(taskId, { status });
      if (res.success) fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="flex h-[60vh] items-center justify-center">
      <Loader size="lg" />
    </div>
  );

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Tasks</h1>
          <p className="mt-1 text-sm text-slate-500">Search, filter, and update task statuses quickly.</p>
        </div>
      </div>

      <Card className="border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex-1">
            <Input
              icon={Search}
              placeholder="Search by task title, project, or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              theme="light"
              className="h-11"
            />
          </div>
          <div className="flex items-center gap-3">
            <select
              className="h-11 min-w-[140px] cursor-pointer rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition-all focus:ring-2 focus:ring-indigo-500/20"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Tasks</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Completed</option>
            </select>
          </div>
        </div>
      </Card>

      <div className="grid gap-4">
        {filteredTasks.map((task) => (
          <Card key={task._id} className="border-slate-200 bg-white p-0 shadow-sm">
            <div className="flex flex-col justify-between gap-6 p-6 md:flex-row md:items-center">
              <div className="flex items-start gap-5">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{task.title}</h3>
                    <Badge variant={
                      task.status === 'done' ? 'success' : 
                      task.status === 'in-progress' ? 'warning' : 'default'
                    } className="text-[10px] uppercase tracking-wider">
                      {task.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                    <div className="flex items-center">
                      Project: {task.projectId?.name || 'N/A'}
                    </div>
                    <div className={cn(
                      "flex items-center",
                      new Date(task.dueDate) < new Date() && task.status !== 'done' ? "text-red-500" : ""
                    )}>
                      <Calendar size={14} className="mr-1.5 text-indigo-600" />
                      Due {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div>Assigned: {task.assignedTo?.name || 'N/A'}</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4 md:border-none md:pt-0">
                <span className="hidden text-xs font-bold text-slate-500 lg:block">Status</span>
                <select
                  value={task.status}
                  onChange={(e) => updateTaskStatus(task._id, e.target.value)}
                  className="h-10 min-w-[130px] cursor-pointer rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 outline-none transition-all focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Completed</option>
                </select>
              </div>
            </div>
          </Card>
        ))}

        {filteredTasks.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <h3 className="text-xl font-bold text-slate-900">No tasks found</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm text-slate-500">
              We couldn't find any tasks matching your current search or filters.
            </p>
            {(filter !== 'all' || search) && (
              <button 
                onClick={() => { setFilter('all'); setSearch(''); }}
                className="mt-6 text-sm font-semibold text-indigo-300 hover:text-indigo-200"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tasks;
