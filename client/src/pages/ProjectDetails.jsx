import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectService, taskService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  Plus, 
  Users, 
  CheckSquare, 
  Calendar, 
  User as UserIcon,
  ChevronLeft,
  Mail,
  Clock,
  LayoutGrid,
  MoreVertical,
  AlertCircle
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Loader from '../components/ui/Loader';
import Badge from '../components/ui/Badge';
import { cn } from '../utils/cn';

const ProjectDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [memberEmail, setMemberEmail] = useState('');
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    dueDate: '',
    projectId: id
  });

  const fetchData = async () => {
    try {
      const [projRes, tasksRes] = await Promise.all([
        projectService.getProject(id),
        taskService.getProjectTasks(id)
      ]);
      if (projRes.success) setProject(projRes.data);
      if (tasksRes.success) setTasks(tasksRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      const res = await taskService.createTask(newTask);
      if (res.success) {
        setShowTaskModal(false);
        setNewTask({ title: '', description: '', assignedTo: '', dueDate: '', projectId: id });
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      const res = await projectService.addMember(id, memberEmail);
      if (res.success) {
        setShowMemberModal(false);
        setMemberEmail('');
        fetchData();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add member');
    }
  };

  const updateTaskStatus = async (taskId, status) => {
    try {
      const res = await taskService.updateTask(taskId, { status });
      if (res.success) fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="flex h-[60vh] items-center justify-center">
      <Loader size="lg" />
    </div>
  );
  
  if (!project) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-gray-900">Project not found</h2>
      <Link to="/projects">
        <Button variant="ghost" className="mt-4">Back to Projects</Button>
      </Link>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <Link to="/projects" className="flex items-center text-sm font-bold text-indigo-600 hover:text-indigo-500 transition-colors w-fit group">
          <ChevronLeft size={16} className="mr-1 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>
<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-100">
              <LayoutGrid size={32} />
            </div>
            <div>
                <h1 className="text-3xl font-bold text-slate-900">{project.name}</h1>
              <p className="mt-1 text-slate-500">{project.description}</p>
            </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            {user?.role === 'admin' && (
              <>
                <Button variant="secondary" onClick={() => setShowMemberModal(true)} className="flex-1 md:flex-none">
                  <Users className="mr-2 h-4 w-4" /> Add Member
                </Button>
                <Button onClick={() => setShowTaskModal(true)} className="flex-1 md:flex-none shadow-lg shadow-indigo-100">
                  <Plus className="mr-2 h-4 w-4" /> New Task
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tasks Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
<h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
              <CheckSquare size={20} className="text-indigo-600" />
              Project Tasks
              <Badge variant="info" className="ml-2">{tasks.length}</Badge>
            </h2>
          </div>
          
          <div className="grid gap-4">
            {tasks.map((task) => (
              <Card key={task._id} className="group hover:ring-2 hover:ring-indigo-100 transition-all p-5">
                <div className="flex justify-between items-start gap-4">
<div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-slate-900 transition-colors group-hover:text-indigo-600">
                        {task.title}
                      </h3>
                      <Badge variant={
                        task.status === 'done' ? 'success' : 
                        task.status === 'in-progress' ? 'warning' : 'default'
                      } className="text-[10px] uppercase tracking-wider">
                        {task.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    <p className="line-clamp-2 text-sm leading-relaxed text-slate-500">
                      {task.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <div className="flex items-center text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">
                        <UserIcon size={12} className="mr-1.5" />
                        {task.assignedTo?.name}
                      </div>
                      <div className={cn(
                        "flex items-center text-xs font-semibold px-2 py-1 rounded-lg",
                        new Date(task.dueDate) < new Date() && task.status !== 'done' 
                          ? "bg-red-50 text-red-600" 
                          : "bg-slate-100 text-slate-500"
                      )}>
                        <Clock size={12} className="mr-1.5" />
                        {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                  </div>
                  
<div className="flex flex-col items-end gap-3">
                    <button className="text-slate-400 hover:text-slate-600 transition-colors">
                      <MoreVertical size={18} />
                    </button>
                    <select
                      value={task.status}
                      onChange={(e) => updateTaskStatus(task._id, e.target.value)}
                      className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 outline-none transition-all focus:ring-2 focus:ring-indigo-500/20"
                    >
                      <option value="todo">Todo</option>
                      <option value="in-progress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </div>
                </div>
              </Card>
            ))}
            
            {tasks.length === 0 && (
              <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-gray-100">
                <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4">
                  <CheckSquare size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No tasks yet</h3>
                <p className="text-gray-500 mt-1 max-w-xs mx-auto text-sm">
                  Get started by creating the first task for this project.
                </p>
                {user?.role === 'admin' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowTaskModal(true)}
                    className="mt-4 text-indigo-600 font-bold"
                  >
                    Add first task
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Section */}
        <div className="space-y-8">
{/* Members Card */}
          <Card className="p-0 overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Users size={20} className="text-indigo-600" />
                Team Members
              </h2>
            </div>
            <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
              {project.members.map((member) => (
                <div key={member._id} className="p-4 flex items-center justify-between group hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold border border-indigo-100 group-hover:scale-110 transition-transform">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{member.name}</p>
                      <p className="text-xs font-medium text-slate-500">{member.email}</p>
                    </div>
                  </div>
                  {member._id === project.createdBy?._id && (
                    <Badge variant="info" className="text-[10px]">Owner</Badge>
                  )}
                </div>
              ))}
            </div>
          </Card>

{/* Project Info Card */}
          <Card>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-slate-500">Project Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Tasks Progress</span>
                <span className="font-bold text-sm">
                  {tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'done').length / tasks.length) * 100) : 0}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-1000" 
                  style={{ width: `${tasks.length > 0 ? (tasks.filter(t => t.status === 'done').length / tasks.length) * 100 : 0}%` }}
                />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-2xl font-bold text-slate-900">{tasks.filter(t => t.status !== 'done').length}</p>
                  <p className="text-[10px] font-bold uppercase text-slate-500">Remaining</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{tasks.filter(t => t.status === 'done').length}</p>
                  <p className="text-[10px] font-bold uppercase text-slate-500">Completed</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Task Modal */}
      <Modal
        isOpen={showTaskModal}
        onClose={() => setShowTaskModal(false)}
        title="Create New Task"
      >
<form onSubmit={handleCreateTask} className="space-y-5">
          <Input
            label="Task Title"
            placeholder="e.g. Design Login Page"
            required
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <div className="space-y-1.5">
            <label className="ml-1 text-sm font-medium text-slate-700">Description</label>
            <textarea
              required
              rows={3}
              placeholder="Describe the task details..."
              className="flex w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="ml-1 text-sm font-medium text-slate-700">Assignee</label>
              <select
                required
                className="flex w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                value={newTask.assignedTo}
                onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
              >
                <option value="">Select member</option>
                {project.members.map(m => (
                  <option key={m._id} value={m._id}>{m.name}</option>
                ))}
              </select>
            </div>
            <Input
              label="Due Date"
              type="date"
              required
              value={newTask.dueDate}
              onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="secondary" className="flex-1" onClick={() => setShowTaskModal(false)}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Create Task
            </Button>
          </div>
        </form>
      </Modal>

      {/* Member Modal */}
      <Modal
        isOpen={showMemberModal}
        onClose={() => setShowMemberModal(false)}
        title="Add Team Member"
      >
<form onSubmit={handleAddMember} className="space-y-6">
          <div className="p-4 bg-indigo-50 rounded-2xl flex items-start gap-3 border border-indigo-100">
            <div className="mt-1 text-indigo-600"><AlertCircle size={20} /></div>
            <p className="text-xs text-indigo-700 leading-relaxed font-medium">
              Adding a member will grant them access to view this project and all its tasks. They can also be assigned to tasks.
            </p>
          </div>
          <Input
            label="Email Address"
            type="email"
            icon={Mail}
            placeholder="colleague@company.com"
            required
            value={memberEmail}
            onChange={(e) => setMemberEmail(e.target.value)}
          />
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" className="flex-1" onClick={() => setShowMemberModal(false)}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Invite Member
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProjectDetails;
