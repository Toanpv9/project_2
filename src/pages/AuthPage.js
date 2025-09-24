import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const extractErrorMessage = async (res) => {
  try {
    const data = await res.clone().json();
    const base = data.message || data.error || data.title || 'Request failed';
    const details = Array.isArray(data.errors)
      ? data.errors.join(', ')
      : typeof data.errors === 'object' && data.errors !== null
        ? Object.entries(data.errors).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`).join('; ')
        : '';
    return `${base}${details ? ` — ${details}` : ''}`;
  } catch (_) {
    try {
      const text = await res.clone().text();
      return text || `HTTP ${res.status}`;
    } catch (__) {
      return `HTTP ${res.status}`;
    }
  }
};

export function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password })
      });
      if (!res.ok) {
        const msg = await extractErrorMessage(res);
        throw new Error(msg || 'Login failed');
      }
      const data = await res.json().catch(() => ({}));
      if (data && (data.token || data.accessToken)) {
        localStorage.setItem('authToken', data.token || data.accessToken);
      }
      if (data && (data.email || data.user?.email)) {
        localStorage.setItem('authEmail', data.email || data.user?.email);
      } else {
        localStorage.setItem('authEmail', form.email);
      }
      window.dispatchEvent(new Event('auth:changed'));
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section" style={{ paddingTop: 80, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5">
            <div className="card shadow-sm border-0">
              <div className="card-body p-5">
                <h2 className="heading text-primary mb-4 text-center">Login</h2>
                {error && <div className="alert alert-danger" role="alert">{error}</div>}
                <form method="post" onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" name="email" required value={form.email} onChange={handleChange} />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" name="password" required value={form.password} onChange={handleChange} />
                  </div>
                  <button className="btn btn-primary w-100" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if ((form.password || '').length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (!form.phone || form.phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, password: form.password })
      });
      if (!res.ok) {
        const msg = await extractErrorMessage(res);
        throw new Error(msg || 'Signup failed');
      }
      const data = await res.json().catch(() => ({}));
      setSuccess('Account created. Redirecting to login...');
      setTimeout(() => navigate('/login'), 1000);
    } catch (err) {
      setError(err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section" style={{ paddingTop: 80, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5">
            <div className="card shadow-sm border-0">
              <div className="card-body p-5">
                <h2 className="heading text-primary mb-4 text-center">Sign Up</h2>
                {error && <div className="alert alert-danger" role="alert">{error}</div>}
                {success && <div className="alert alert-success" role="alert">{success}</div>}
                <form method="post" onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" name="name" required value={form.name} onChange={handleChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" name="email" required value={form.email} onChange={handleChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input type="tel" className="form-control" name="phone" required value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" name="password" required value={form.password} onChange={handleChange} />
                  </div>
                  <button className="btn btn-primary w-100" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
