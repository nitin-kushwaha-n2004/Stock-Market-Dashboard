import { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await API.post('/auth/forgot-password', { email });
      const devToken = res.data?.resetToken;
      if (devToken) {
        setToken(devToken);
        setMessage(`Reset token generated. Paste below to set a new password.`);
      } else {
        setMessage('Reset request accepted. Use token from your backend flow.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to request password reset');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await API.post('/auth/reset-password', { token, password });
      setMessage(res.data?.message || 'Password reset successful. Please login.');
      setPassword('');
      setToken('');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Forgot Password</h2>
        <p style={{ textAlign: 'center', marginBottom: 22, color: 'var(--muted)' }}>
          Request reset token and set a new password.
        </p>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleRequestReset}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-outline" style={{ width: '100%', marginBottom: 14 }} disabled={loading}>
            {loading ? 'Please wait...' : 'Send Reset Token'}
          </button>
        </form>

        <form onSubmit={handleResetPassword}>
          <div className="form-group">
            <label>Reset Token</label>
            <input
              type="text"
              name="token"
              placeholder="Enter reset token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Please wait...' : 'Reset Password'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 16, fontSize: '0.9rem', color: 'var(--muted)' }}>
          Remembered your password?{' '}
          <Link to="/login" style={{ color: 'var(--primary-2)', textDecoration: 'none', fontWeight: 700 }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
