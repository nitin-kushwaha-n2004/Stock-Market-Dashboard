const TransactionTable = ({ transactions, isAdmin, onApprove, onReject }) => {
  if (!transactions || transactions.length === 0) {
    return <p style={{ color: 'var(--muted)' }}>No transactions found.</p>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {isAdmin && <th>User</th>}
            <th>Symbol</th>
            <th>Type</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx._id}>
              {isAdmin && <td>{tx.userName || tx.user?.name || '-'}</td>}
              <td><strong>{tx.symbol}</strong></td>
              <td style={{ color: tx.type === 'buy' ? 'var(--success)' : 'var(--danger)', fontWeight: 700 }}>
                {tx.type.toUpperCase()}
              </td>
              <td>{tx.quantity}</td>
              <td>${tx.price.toFixed(2)}</td>
              <td>${(tx.quantity * tx.price).toFixed(2)}</td>
              <td className={`status-${tx.status}`}>{tx.status.toUpperCase()}</td>
              <td>{new Date(tx.createdAt).toLocaleDateString()}</td>
              {isAdmin && (
                <td>
                  {tx.status === 'pending' && (
                    <>
                      <button className="btn btn-success btn-sm" style={{ marginRight: 6 }} onClick={() => onApprove(tx._id)}>
                        Approve
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => onReject(tx._id)}>
                        Reject
                      </button>
                    </>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
