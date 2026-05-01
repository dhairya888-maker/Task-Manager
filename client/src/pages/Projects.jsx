import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Briefcase, FolderKanban, Plus } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Loader from '../components/ui/Loader';
import Modal from '../components/ui/Modal';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newProject, setNewProject] = useState({ name: '', description: '' });
  const { user } = useAuth();

  const fetchProjects = async () => {
    try {
      const res = await projectService.getProjects();
      if (res.success) setProjects(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await projectService.createProject(newProject);
      if (res.success) {
        setShowModal(false);
        setNewProject({ name: '', description: '' });
        fetchProjects();
      }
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
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Projects</h1>
          <p className="mt-1 text-sm text-slate-500">Manage and collaborate on all active workstreams.</p>
        </div>
        {user?.role === 'admin' && (
          <Button onClick={() => setShowModal(true)}>
            <Plus className="h-4 w-4" /> Create Project
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Link key={project._id} to={`/projects/${project._id}`} className="group">
            <Card hover className="flex h-full flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-indigo-600">
                    <FolderKanban size={24} />
                </div>
                <Badge variant="info">{project.members?.length || 0} members</Badge>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900">{project.name}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-slate-500">{project.description}</p>
              </div>
              <p className="text-xs text-slate-400">Created by {project.createdBy?.name || 'Unknown'}</p>
            </Card>
          </Link>
        ))}

        {projects.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Briefcase size={40} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">No projects yet</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm text-slate-500">
              Start by creating your first project to begin managing tasks with your team.
            </p>
            {user?.role === 'admin' && (
              <Button variant="secondary" onClick={() => setShowModal(true)} className="mt-6">
                Create your first project
              </Button>
            )}
          </div>
        )}
      </div>

<Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Create New Project"
      >
        <form onSubmit={handleCreate} className="space-y-6">
          <Input
            label="Project Name"
            placeholder="e.g. Website Redesign"
            required
            value={newProject.name}
            onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
          />
          <div className="space-y-1.5">
            <label className="ml-1 text-sm font-medium text-slate-700">Description</label>
            <textarea
              required
              rows={4}
              placeholder="What is this project about?"
              className="flex w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
            >
              Create Project
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Projects;
