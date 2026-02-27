import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
  const { user, logout, watchlistCount } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">StockDash Pro</Link>

      <ul className="navbar-links">
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/my-panel">My Portfolio</Link></li>
        {user?.role === 'admin' && <li><Link to="/admin">Admin Panel</Link></li>}

        <li style={{ opacity: 0.8, fontSize: '0.9rem' }}>
          {user?.name}
          {watchlistCount > 0 && <span className="badge">{watchlistCount}</span>}
        </li>

        <li>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? 'L' : 'D'}
          </button>
        </li>

        <li>
          <button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
