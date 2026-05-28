const axios = require('axios');

const responseCache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

const tripService = {
  async getTripData(endpoint, params) {
    const key = JSON.stringify({ endpoint, params });
    const cached = responseCache.get(key);

    if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
      return cached.data;
    }

    const response = await axios.get(endpoint, { params });
    
    responseCache.set(key, {
      data: response.data,
      timestamp: Date.now()
    });

    return response.data;
  }
};

module.exports = tripService;
