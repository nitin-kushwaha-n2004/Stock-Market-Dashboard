const User = require('../models/User');

// @desc  Add stock to watchlist
// @route POST /api/watchlist/add
const addToWatchlist = async (req, res) => {
  const { symbol } = req.body;
  try {
    const user = await User.findById(req.user.id);
    if (user.watchlist.includes(symbol)) {
      return res.status(400).json({ message: 'Stock already in watchlist' });
    }
    user.watchlist.push(symbol);
    await user.save();
    res.json({ message: 'Stock added to watchlist', watchlist: user.watchlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Remove stock from watchlist
// @route DELETE /api/watchlist/remove/:symbol
const removeFromWatchlist = async (req, res) => {
  const { symbol } = req.params;
  try {
    const user = await User.findById(req.user.id);
    user.watchlist = user.watchlist.filter(s => s !== symbol);
    await user.save();
    res.json({ message: 'Stock removed from watchlist', watchlist: user.watchlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get watchlist
// @route GET /api/watchlist
const getWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('watchlist');
    res.json(user.watchlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addToWatchlist, removeFromWatchlist, getWatchlist };
