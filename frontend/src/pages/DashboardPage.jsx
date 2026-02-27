import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import StockCard from '../components/stock/StockCard';
import { useAuth } from '../context/AuthContext';

const POPULAR_STOCKS = ['AAPL', 'TSLA', 'GOOGL', 'MSFT', 'AMZN'];

const DashboardPage = () => {
  const { refreshWatchlistCount } = useAuth();
  const [searchInput, setSearchInput] = useState('');
  const [watchlist, setWatchlist] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState('');
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [addMsg, setAddMsg] = useState('');
  const navigate = useNavigate();

  const fetchWatchlist = async () => {
    try {
      const res = await API.get('/watchlist');
      setWatchlist(res.data);
    } catch {
      setWatchlist([]);
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const handleSearch = async () => {
    if (!searchInput.trim()) return;
    setLoadingSearch(true);
    setSearchResults([]);
    setSearchError('');

    try {
      const res = await API.get(`/stock/search/${searchInput.trim().toUpperCase()}`);
      setSearchResults(res.data.slice(0, 8));
    } catch (err) {
      setSearchResults([]);
      setSearchError(err.response?.data?.message || 'Search failed');
    } finally {
      setLoadingSearch(false);
    }
  };

  const handleAddToWatchlist = async (symbol) => {
    try {
      await API.post('/watchlist/add', { symbol });
      setAddMsg(`${symbol} added to watchlist`);
      await fetchWatchlist();
      await refreshWatchlistCount();
    } catch (err) {
      setAddMsg(err.response?.data?.message || 'Unable to add symbol');
    } finally {
      setTimeout(() => setAddMsg(''), 2800);
    }
  };

  const handleRemoveFromWatchlist = (symbol) => {
    setWatchlist((prev) => prev.filter((s) => s !== symbol));
    refreshWatchlistCount();
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Market Dashboard</h1>
        <p>Search symbols, inspect prices, and manage your watchlist.</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by symbol, example: AAPL"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button className="btn btn-primary" onClick={handleSearch} disabled={loadingSearch}>
          {loadingSearch ? 'Searching...' : 'Search'}
        </button>
      </div>

      {addMsg && (
        <div className={`alert ${addMsg.includes('added') ? 'alert-success' : 'alert-error'}`}>
          {addMsg}
        </div>
      )}
      {searchError && <div className="alert alert-error">{searchError}</div>}

      {searchResults.length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Search Results</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Region</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {searchResults.map((result) => (
                  <tr key={result.symbol}>
                    <td><strong>{result.symbol}</strong></td>
                    <td>{result.name}</td>
                    <td>{result.type}</td>
                    <td>{result.region}</td>
                    <td>
                      <button
                        className="btn btn-outline btn-sm"
                        style={{ marginRight: 6 }}
                        onClick={() => navigate(`/stock/${result.symbol}`)}
                      >
                        View
                      </button>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleAddToWatchlist(result.symbol)}
                      >
                        Add
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Popular Symbols</h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {POPULAR_STOCKS.map((symbol) => (
            <button key={symbol} className="btn btn-outline btn-sm" onClick={() => navigate(`/stock/${symbol}`)}>
              {symbol}
            </button>
          ))}
        </div>
      </div>

      <div className="page-header">
        <h1>My Watchlist ({watchlist.length})</h1>
      </div>

      {watchlist.length === 0 ? (
        <div className="card">
          <p style={{ color: 'var(--muted)' }}>Your watchlist is empty. Search and add symbols to start tracking.</p>
        </div>
      ) : (
        <div className="dashboard-grid">
          {watchlist.map((symbol) => (
            <StockCard key={symbol} symbol={symbol} onRemove={handleRemoveFromWatchlist} />
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
