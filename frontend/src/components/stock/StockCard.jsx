import { useNavigate } from 'react-router-dom';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const StockCard = ({ symbol, data, onRemove }) => {
  const navigate = useNavigate();
  const { refreshWatchlistCount } = useAuth();

  const handleRemove = async (e) => {
    e.stopPropagation();
    try {
      await API.delete(`/watchlist/remove/${symbol}`);
      refreshWatchlistCount();
      if (onRemove) onRemove(symbol);
    } catch {
      alert('Failed to remove symbol');
    }
  };

  const isPositive = data?.change >= 0;

  return (
    <div className="card" style={{ cursor: 'pointer' }} onClick={() => navigate(`/stock/${symbol}`)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem' }}>{symbol}</h3>
          {data ? (
            <>
              <div className="stock-price">${data.price?.toFixed(2)}</div>
              <div className={isPositive ? 'change-positive' : 'change-negative'}>
                {isPositive ? '+' : '-'} {data.changePercent}
              </div>
            </>
          ) : (
            <div style={{ color: 'var(--muted)', marginTop: 8 }}>Open for details</div>
          )}
        </div>
        {onRemove && (
          <button className="btn btn-danger btn-sm" onClick={handleRemove}>
            Remove
          </button>
        )}
      </div>
    </div>
  );
};

export default StockCard;
