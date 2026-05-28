// backend/services/tripService.js
const axios = require('axios');

// Cache store: Map<key, { data, timestamp }>
const responseCache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

const getCacheKey = (params) => JSON.stringify(params);

const tripService = {
  async getTripData(endpoint, params) {
    const key = getCacheKey({ endpoint, params });
    const cached = responseCache.get(key);

    // Check if cache is fresh
    if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
      return cached.data;
    }

    // Fetch from API
    const response = await axios.get(endpoint, { params });
    
    // Store in cache
    responseCache.set(key, {
      data: response.data,
      timestamp: Date.now()
    });

    return response.data;
  }
};

module.exports = tripService;
#done
