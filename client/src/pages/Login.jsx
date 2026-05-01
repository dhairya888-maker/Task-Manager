import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import AuthShell from '../components/AuthShell';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';

const loginHighlights = ['Task clarity', 'Project rhythm', 'Team focus'];

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, login } = useAuth();
  const navigate = useNavigate();

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(form);
      if (res.success) navigate('/');
      else setError(res.message || 'Invalid credentials');
    } catch {
      setError('Connection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Welcome home"
      title="The calm command center for team delivery."
      description="A focused environment for people who want their workday to feel clear, quick, and beautifully under control."
      highlights={loginHighlights}
      footer={
        <>
          New here?{' '}
          <Link className="font-semibold text-cyan-300 hover:text-cyan-200" to="/signup">
            Sign up
          </Link>
        </>
      }
    >
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-white">Welcome back</h2>
        <p className="mt-2 text-sm text-slate-400">Sign in to continue to your workspace.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <Input
          label="Email"
          type="email"
          icon={Mail}
          theme="glass"
          placeholder="name@company.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <Input
          label="Password"
          type="password"
          icon={Lock}
          theme="glass"
          placeholder="••••••••"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <p className="text-right text-xs font-semibold text-cyan-300 hover:text-cyan-200">Forgot password?</p>
        {error && <p className="rounded-2xl border border-red-400/30 bg-red-500/10 p-3 text-xs text-red-200">{error}</p>}
        <Button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400" loading={loading}>
          Sign in
        </Button>
        <button
          type="button"
          className="w-full rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/15"
        >
          Continue with Google
        </button>
      </form>
    </AuthShell>
  );
};

export default Login;
