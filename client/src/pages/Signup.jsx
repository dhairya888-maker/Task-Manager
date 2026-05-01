import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Lock, Mail, UserCircle2 } from 'lucide-react';
import AuthShell from '../components/AuthShell';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

const signupHighlights = ['Clean planning', 'Visible ownership', 'Daily momentum'];

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'member',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, signup } = useAuth();
  const navigate = useNavigate();

  if (user) return <Navigate to="/" replace />;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await signup(formData);
      if (res.success) {
        navigate('/');
      } else {
        setError(res.message || 'Registration failed');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Start fresh"
      title="Build a workspace that keeps every task in motion."
      description="A premium planning surface for teams who want fewer loose ends and more confident execution."
      highlights={signupHighlights}
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-cyan-300 transition-colors hover:text-cyan-200">
            Sign In
          </Link>
        </>
      }
    >
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-white">Create account</h1>
        <p className="mt-2 text-sm text-slate-400">Set up your workspace in a minute.</p>
      </div>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        {error && (
          <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-xs font-semibold text-red-200">
            {error}
          </div>
        )}
        <Input
          label="Full Name"
          name="name"
          type="text"
          icon={UserCircle2}
          placeholder="John Doe"
          theme="glass"
          required
          value={formData.name}
          onChange={handleChange}
        />
        <Input
          label="Email Address"
          name="email"
          type="email"
          icon={Mail}
          placeholder="name@company.com"
          theme="glass"
          required
          value={formData.email}
          onChange={handleChange}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          icon={Lock}
          placeholder="••••••••"
          theme="glass"
          required
          value={formData.password}
          onChange={handleChange}
        />

        <div className="space-y-2">
          <label className="ml-1 text-sm font-semibold text-slate-200">Account Role</label>
          <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/12 bg-white/10 p-1">
            {['member', 'admin'].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setFormData({ ...formData, role })}
                className={cn(
                  'flex items-center justify-center rounded-xl px-4 py-3 text-xs font-bold transition-all duration-300',
                  formData.role === role
                    ? 'bg-gradient-to-r from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-600/20'
                    : 'text-slate-400 hover:bg-white/10 hover:text-slate-100',
                )}
              >
                <span className="capitalize">{role}</span>
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" loading={loading} className="w-full rounded-2xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400">
          Create Account
        </Button>
      </form>
    </AuthShell>
  );
};

export default Signup;
