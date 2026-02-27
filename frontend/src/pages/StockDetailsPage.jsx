import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import ChartComponent from '../components/stock/ChartComponent';
import { useAuth } from '../context/AuthContext';

const StockDetailsPage = () => {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const { refreshWatchlistCount } = useAuth();

  const [quote, setQuote] = useState(null);
  const [history, setHistory] = useState([]);
  const [stockError, setStockError] = useState('');
  const [loadingQuote, setLoadingQuote] = useState(true);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [tradeForm, setTradeForm] = useState({ type: 'buy', quantity: 1 });
  const [tradeMsg, setTradeMsg] = useState('');
  const [tradeLoading, setTradeLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setStockError('');
      try {
        setLoadingQuote(true);
        const qRes = await API.get(`/stock/quote/${symbol}`);
        setQuote(qRes.data);
      } catch (err) {
        setQuote(null);
        setStockError(err.response?.data?.message || 'Unable to load stock data.');
      } finally {
        setLoadingQuote(false);
      }

      try {
        setLoadingHistory(true);
        const hRes = await API.get(`/stock/history/${symbol}`);
        setHistory(hRes.data);
      } catch (err) {
        setHistory([]);
        setStockError((prev) => prev || err.response?.data?.message || 'Unable to load stock history.');
      } finally {
        setLoadingHistory(false);
      }
    };

    fetchData();
  }, [symbol]);

  const handleAddWatchlist = async () => {
    try {
      await API.post('/watchlist/add', { symbol });
      refreshWatchlistCount();
      setTradeMsg(`${symbol} added to watchlist`);
    } catch (err) {
      setTradeMsg(err.response?.data?.message || 'Unable to add stock');
    } finally {
      setTimeout(() => setTradeMsg(''), 3000);
    }
  };

  const handleTrade = async () => {
    if (!quote) return;
    setTradeLoading(true);
    setTradeMsg('');

    try {
      await API.post('/transactions', {
        symbol,
        type: tradeForm.type,
        quantity: parseInt(tradeForm.quantity, 10),
        price: quote.price,
      });
      setTradeMsg(`${tradeForm.type.toUpperCase()} request submitted`);
    } catch (err) {
      setTradeMsg(err.response?.data?.message || 'Trade failed');
    } finally {
      setTradeLoading(false);
      setTimeout(() => setTradeMsg(''), 3500);
    }
  };

  const isPositive = quote?.change >= 0;

  return (
    <div className="page">
      <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>
        Back
      </button>

      {loadingQuote ? (
        <div className="loader">Loading stock data...</div>
      ) : !quote ? (
        <div className="alert alert-error">{stockError || 'Unable to load stock data.'}</div>
      ) : (
        <>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h1 style={{ fontSize: '2rem' }}>{symbol}</h1>
                <div className="stock-price">${quote.price?.toFixed(2)}</div>
                <div className={isPositive ? 'change-positive' : 'change-negative'}>
                  {isPositive ? '+' : '-'} ${Math.abs(quote.change).toFixed(2)} ({quote.changePercent})
                </div>
              </div>
              <button className="btn btn-outline" onClick={handleAddWatchlist}>
                Add to Watchlist
              </button>
            </div>

            <div className="stats-row" style={{ marginTop: 16 }}>
              <div className="card stat-item">
                <div className="stat-label">Day High</div>
                <div className="stat-value">${quote.high?.toFixed(2)}</div>
              </div>
              <div className="card stat-item">
                <div className="stat-label">Day Low</div>
                <div className="stat-value">${quote.low?.toFixed(2)}</div>
              </div>
              <div className="card stat-item">
                <div className="stat-label">Prev Close</div>
                <div className="stat-value">${quote.previousClose?.toFixed(2)}</div>
              </div>
              <div className="card stat-item">
                <div className="stat-label">Volume</div>
                <div className="stat-value">{parseInt(quote.volume, 10).toLocaleString()}</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 12 }}>30 Day Price History</h3>
            {loadingHistory ? <div className="loader">Loading chart...</div> : <ChartComponent data={history} />}
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Place Trade Request</h3>
            {tradeMsg && (
              <div className={`alert ${tradeMsg.includes('submitted') || tradeMsg.includes('added') ? 'alert-success' : 'alert-error'}`}>
                {tradeMsg}
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'end' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Type</label>
                <select value={tradeForm.type} onChange={(e) => setTradeForm({ ...tradeForm, type: e.target.value })}>
                  <option value="buy">Buy</option>
                  <option value="sell">Sell</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={tradeForm.quantity}
                  onChange={(e) => setTradeForm({ ...tradeForm, quantity: e.target.value })}
                />
              </div>

              <div>
                <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: 8 }}>
                  Estimated value: ${(tradeForm.quantity * (quote?.price || 0)).toFixed(2)}
                </div>
                <button
                  className={`btn ${tradeForm.type === 'buy' ? 'btn-success' : 'btn-danger'}`}
                  onClick={handleTrade}
                  disabled={tradeLoading}
                >
                  {tradeLoading ? 'Submitting...' : `Submit ${tradeForm.type.toUpperCase()}`}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default StockDetailsPage;
