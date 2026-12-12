import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, User, Eye, EyeOff, ArrowRight, ArrowLeft, ShieldAlert } from 'lucide-react';
import Logo from '../components/Logo';
import { API_BASE } from '../api';

export default function LoginPage({ onLoginSuccess }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        localStorage.setItem('pesadeals_admin_token', data.token);
        localStorage.setItem('pesadeals_admin_user', data.username);
        if (onLoginSuccess) {
          onLoginSuccess(data.token, data.username);
        } else {
          navigate('/admin');
        }
      } else {
        setError(data.error || 'Invalid username or password');
      }
    } catch (err) {
      console.error(err);
      setError('Connection to auth server failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] flex-col justify-center px-4 py-10">
      <div className="mx-auto w-full max-w-sm">
        <div className="mb-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5C6B63] transition-colors duration-200 hover:text-[#0B4A32]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to the site</span>
          </Link>
        </div>

        <div className="rounded-lg border border-[#10201A]/10 bg-white p-6 sm:p-7">
          <div className="mb-6">
            <div className="mb-3">
              <Logo size={32} />
            </div>
            <h1 className="text-lg font-semibold text-[#10201A]">Admin sign in</h1>
            <p className="mt-1 text-[13px] text-[#5C6B63]">
              Manage deals, tracking links and click logs.
            </p>
          </div>

          {error && (
            <div className="mb-4 flex items-start gap-2 border-l-2 border-rose-400 pl-3 text-[13px] leading-5 text-rose-700">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#26352E]">
                Username
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A958F]" />
                <input
                  type="text"
                  required
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-md border border-[#10201A]/10 bg-[#F8FAF8] py-3 pl-10 pr-3 text-[15px] text-[#10201A] placeholder-[#8A958F] transition-colors duration-200 focus:border-[#0B4A32] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#26352E]">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A958F]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoFocus
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-[#10201A]/10 bg-[#F8FAF8] py-3 pl-10 pr-11 text-[15px] text-[#10201A] placeholder-[#8A958F] transition-colors duration-200 focus:border-[#0B4A32] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#8A958F] transition-colors duration-200 hover:text-[#10201A]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-md bg-[#0B4A32] px-4 py-3.5 text-sm font-semibold text-[#F4F5F1] transition-colors duration-200 hover:bg-[#083826] disabled:opacity-60"
            >
              <span>{loading ? 'Signing in...' : 'Sign in'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
