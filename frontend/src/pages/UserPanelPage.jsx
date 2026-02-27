import { useState, useEffect } from 'react';
import API from '../services/api';
import TransactionTable from '../components/trading/TransactionTable';
import { useAuth } from '../context/AuthContext';

const UserPanelPage = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    try {
      const res = await API.get('/transactions/my');
      setTransactions(res.data);
    } catch {
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const pending = transactions.filter((tx) => tx.status === 'pending').length;
  const approved = transactions.filter((tx) => tx.status === 'approved').length;
  const rejected = transactions.filter((tx) => tx.status === 'rejected').length;

  return (
    <div className="page">
      <div className="page-header">
        <h1>My Portfolio - {user?.name}</h1>
        <p>Track buy/sell requests and order history.</p>
      </div>

      <div className="stats-row" style={{ marginBottom: 18 }}>
        <div className="card stat-item">
          <div className="stat-label">Total Orders</div>
          <div className="stat-value">{transactions.length}</div>
        </div>
        <div className="card stat-item">
          <div className="stat-label">Pending</div>
          <div className="stat-value status-pending">{pending}</div>
        </div>
        <div className="card stat-item">
          <div className="stat-label">Approved</div>
          <div className="stat-value status-approved">{approved}</div>
        </div>
        <div className="card stat-item">
          <div className="stat-label">Rejected</div>
          <div className="stat-value status-rejected">{rejected}</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Transaction History</h3>
        {loading ? <div className="loader">Loading transactions...</div> : <TransactionTable transactions={transactions} isAdmin={false} />}
      </div>
    </div>
  );
};

export default UserPanelPage;
