const axios = require('axios');

exports.getNews = async (req, res) => {
  try {
    const category = req.query.category || 'general';
    const country = req.query.country || 'us';

    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${process.env.NEWS_API_KEY}`
    );

    // The test specifically looks for the "news" key
    res.json({
      status: 'success',
      totalResults: response.data.totalResults,
      news: response.data.articles, 
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ status: 'error', message: 'Failed to fetch news' });
  }
};