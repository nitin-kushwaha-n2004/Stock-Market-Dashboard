import { useState, useEffect } from 'react';
import API from '../services/api';
import TransactionTable from '../components/trading/TransactionTable';

const AdminPanelPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('transactions');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [txRes, userRes] = await Promise.all([API.get('/transactions/all'), API.get('/auth/users')]);
      setTransactions(txRes.data);
      setUsers(userRes.data);
    } catch {
      setTransactions([]);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApprove = async (id) => {
    try {
      await API.put(`/transactions/${id}/status`, { status: 'approved' });
      setTransactions((prev) => prev.map((tx) => (tx._id === id ? { ...tx, status: 'approved' } : tx)));
    } catch {
      alert('Failed to approve');
    }
  };

  const handleReject = async (id) => {
    try {
      await API.put(`/transactions/${id}/status`, { status: 'rejected' });
      setTransactions((prev) => prev.map((tx) => (tx._id === id ? { ...tx, status: 'rejected' } : tx)));
    } catch {
      alert('Failed to reject');
    }
  };

  const pending = transactions.filter((tx) => tx.status === 'pending').length;

  const tabButtonStyle = (tab) => ({
    border: 'none',
    borderRadius: 10,
    padding: '8px 12px',
    cursor: 'pointer',
    fontWeight: 700,
    background: activeTab === tab ? 'var(--primary)' : 'var(--surface)',
    color: activeTab === tab ? '#fff' : 'var(--text)',
    borderColor: 'var(--line)',
  });

  return (
    <div className="page">
      <div className="page-header">
        <h1>Admin Panel</h1>
        <p>Review trade requests and manage users.</p>
      </div>

      <div className="stats-row" style={{ marginBottom: 18 }}>
        <div className="card stat-item">
          <div className="stat-label">Total Users</div>
          <div className="stat-value">{users.length}</div>
        </div>
        <div className="card stat-item">
          <div className="stat-label">Total Transactions</div>
          <div className="stat-value">{transactions.length}</div>
        </div>
        <div className="card stat-item">
          <div className="stat-label">Pending Approvals</div>
          <div className="stat-value status-pending">{pending}</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <button style={tabButtonStyle('transactions')} onClick={() => setActiveTab('transactions')}>
          Transactions
          {pending > 0 && <span className="badge">{pending}</span>}
        </button>
        <button style={tabButtonStyle('users')} onClick={() => setActiveTab('users')}>
          Users
        </button>
      </div>

      <div className="card">
        {loading ? (
          <div className="loader">Loading panel data...</div>
        ) : activeTab === 'transactions' ? (
          <>
            <h3 style={{ marginBottom: 12 }}>All Transactions</h3>
            <TransactionTable transactions={transactions} isAdmin={true} onApprove={handleApprove} onReject={handleReject} />
          </>
        ) : (
          <>
            <h3 style={{ marginBottom: 12 }}>All Users</h3>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Watchlist</th>
                    <th>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td><strong>{user.name}</strong></td>
                      <td>{user.email}</td>
                      <td>{user.role.toUpperCase()}</td>
                      <td>{user.watchlist?.length || 0}</td>
                      <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminPanelPage;
