import { Link, useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>StockDash Pro</h2>
        <p style={{ textAlign: 'center', marginBottom: 22, color: 'var(--muted)' }}>
          Sign in to access your stock dashboard.
        </p>
        <LoginForm onSuccess={() => navigate('/dashboard')} />
        <p style={{ textAlign: 'center', marginTop: 18, fontSize: '0.9rem', color: 'var(--muted)' }}>
          Do not have an account?{' '}
          <Link to="/signup" style={{ color: 'var(--primary-2)', textDecoration: 'none', fontWeight: 700 }}>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
