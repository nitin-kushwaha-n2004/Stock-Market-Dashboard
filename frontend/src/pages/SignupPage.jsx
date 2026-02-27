import { Link, useNavigate } from 'react-router-dom';
import SignupForm from '../components/auth/SignupForm';

const SignupPage = () => {
  const navigate = useNavigate();

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create StockDash Pro Account</h2>
        <p style={{ textAlign: 'center', marginBottom: 22, color: 'var(--muted)' }}>
          Register as user or admin and start managing watchlists and trades.
        </p>
        <SignupForm onSuccess={() => navigate('/dashboard')} />
        <p style={{ textAlign: 'center', marginTop: 18, fontSize: '0.9rem', color: 'var(--muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--primary-2)', textDecoration: 'none', fontWeight: 700 }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
