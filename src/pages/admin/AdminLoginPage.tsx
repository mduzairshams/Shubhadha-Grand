import React, { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, UtensilsCrossed, ArrowLeft, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminLoginPage: React.FC = () => {
  const { isAdminAuthenticated, loginAdmin } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAdminAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const ok = loginAdmin(email, password);
    if (ok) {
      navigate('/admin/dashboard', { replace: true });
    } else {
      setError('Invalid demo credentials. Use admin@shubhadha.com / Admin@123');
    }
  };

  const fillDemo = () => {
    setEmail('admin@shubhadha.com');
    setPassword('Admin@123');
    setError('');
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#171717] px-4 py-12 text-white sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/65 transition hover:text-[#C49A52]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Customer Website
        </Link>

        <div className="mt-6 rounded-3xl border border-white/10 bg-[#212121] p-7 shadow-2xl sm:p-9">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C49A52]/15 text-[#C49A52]">
              <UtensilsCrossed className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold text-white">
                Shubhadha Grand
              </h1>
              <p className="text-xs tracking-wider text-[#C49A52] uppercase">
                Staff &amp; Management POS (Demo)
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label className="block text-xs font-semibold tracking-wider text-white/70 uppercase">
                Admin Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@shubhadha.com"
                  className="h-11 w-full rounded-xl border border-white/15 bg-[#171717] pr-4 pl-10 text-sm text-white placeholder:text-white/35 focus:border-[#C49A52] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold tracking-wider text-white/70 uppercase">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 w-full rounded-xl border border-white/15 bg-[#171717] pr-4 pl-10 text-sm text-white placeholder:text-white/35 focus:border-[#C49A52] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="h-12 w-full rounded-xl bg-[#C49A52] text-sm font-bold text-[#171717] transition hover:bg-[#D4AD66]"
            >
              Sign In to Admin Dashboard
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-white/10 bg-[#171717]/80 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#C49A52]">
                <Sparkles className="h-3.5 w-3.5" />
                Demo Credentials
              </p>
              <button
                type="button"
                onClick={fillDemo}
                className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white/20"
              >
                Auto-fill
              </button>
            </div>
            <p className="mt-2 text-xs text-white/75">
              Email: <code className="text-white">admin@shubhadha.com</code>
            </p>
            <p className="text-xs text-white/75">
              Password: <code className="text-white">Admin@123</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
