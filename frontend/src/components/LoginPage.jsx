import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const redirectTo = location.state?.from || '/admin';

  useEffect(() => {
    if (user) navigate(redirectTo, { replace: true });
  }, [user, redirectTo, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-body flex items-center justify-center px-6" data-testid="login-page">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img
            src="/civicbot-logo.jpeg"
            alt="CivicBot Logo"
            className="h-14 w-auto mx-auto cursor-pointer"
            onClick={() => navigate('/')}
          />
          <h1 className="font-display text-3xl font-bold text-stone-900 mt-6 mb-2">Admin Login</h1>
          <p className="text-stone-600 text-sm">Sign in to manage the CivicBot waitlist and blogs.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm"
          data-testid="login-form"
        >
          {error && (
            <div className="mb-5 flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700" data-testid="login-error">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <label className="block mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-600">Email</span>
            <div className="relative mt-1.5">
              <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full pl-11 pr-5 py-3 outline-none text-stone-900 transition-all"
                placeholder="admin@civicbot.co.uk"
                data-testid="login-email-input"
              />
            </div>
          </label>

          <label className="block mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-600">Password</span>
            <div className="relative mt-1.5">
              <Lock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full pl-11 pr-5 py-3 outline-none text-stone-900 transition-all"
                placeholder="••••••••"
                data-testid="login-password-input"
              />
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            data-testid="login-submit-btn"
            className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full px-6 py-3 font-medium transition-all duration-300 shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="text-center text-xs text-stone-500 mt-6">
          ← <button onClick={() => navigate('/')} className="hover:text-[#8B5CF6] transition-colors">Back to home</button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
