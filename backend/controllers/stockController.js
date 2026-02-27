const axios = require('axios');

const BASE_URL = 'https://api.twelvedata.com';
const API_KEY = process.env.TWELVE_DATA_API_KEY || process.env.ALPHA_VANTAGE_API_KEY;

const toNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const getApiErrorMessage = (payload) => {
  if (!payload || typeof payload !== 'object') return null;
  if (payload.status === 'error') return payload.message || 'Stock API request failed';
  if (payload.code === 429) return payload.message || 'Twelve Data rate limit reached';
  return null;
};

// @desc  Get stock quote (current price, high, low, etc.)
// @route GET /api/stock/quote/:symbol
const getStockQuote = async (req, res) => {
  const { symbol } = req.params;

  try {
    const response = await axios.get(`${BASE_URL}/quote`, {
      params: {
        symbol,
        apikey: API_KEY,
      },
    });

    const apiError = getApiErrorMessage(response.data);
    if (apiError) return res.status(429).json({ message: apiError });

    const data = response.data;
    if (!data?.symbol) {
      return res.status(404).json({ message: 'Stock not found or rate limit reached' });
    }

    const change = toNumber(data.change);

    res.json({
      symbol: data.symbol,
      price: toNumber(data.close),
      high: toNumber(data.high),
      low: toNumber(data.low),
      previousClose: toNumber(data.previous_close),
      change,
      changePercent: data.percent_change ? `${data.percent_change}%` : '0%',
      volume: data.volume || '0',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get historical data (daily for last 30 days)
// @route GET /api/stock/history/:symbol
const getStockHistory = async (req, res) => {
  const { symbol } = req.params;

  try {
    const response = await axios.get(`${BASE_URL}/time_series`, {
      params: {
        symbol,
        interval: '1day',
        outputsize: 30,
        order: 'ASC',
        apikey: API_KEY,
      },
    });

    const apiError = getApiErrorMessage(response.data);
    if (apiError) return res.status(429).json({ message: apiError });

    const values = response.data?.values;
    if (!Array.isArray(values) || values.length === 0) {
      return res.status(404).json({ message: 'Historical data not found or rate limit reached' });
    }

    const entries = values.map((item) => ({
      date: (item.datetime || '').split(' ')[0],
      open: toNumber(item.open),
      high: toNumber(item.high),
      low: toNumber(item.low),
      close: toNumber(item.close),
      volume: parseInt(item.volume || '0', 10),
    }));

    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Search stocks by keyword
// @route GET /api/stock/search/:keyword
const searchStock = async (req, res) => {
  const { keyword } = req.params;

  try {
    const response = await axios.get(`${BASE_URL}/symbol_search`, {
      params: {
        symbol: keyword,
        outputsize: 10,
        apikey: API_KEY,
      },
    });

    const apiError = getApiErrorMessage(response.data);
    if (apiError) return res.status(429).json({ message: apiError });

    const matches = response.data?.data || [];
    const results = matches.map((item) => ({
      symbol: item.symbol,
      name: item.instrument_name || item.symbol,
      type: item.instrument_type || 'Stock',
      region: item.country || item.exchange || 'US',
    }));

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStockQuote, getStockHistory, searchStock };
