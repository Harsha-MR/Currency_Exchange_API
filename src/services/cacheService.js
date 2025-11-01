// src/services/cacheService.js
import Quote from '../models/Quote.js';
import { scrapeAllSources } from './scraperService.js';
import { Op } from 'sequelize';

const CACHE_DURATION = 60000; // 60 seconds in milliseconds

// Check if cache is still valid (< 60 seconds old)
export const isCacheValid = async () => {
  try {
    // Get the most recent quote
    const latestQuote = await Quote.findOne({
      order: [['created_at', 'DESC']]
    });
    
    if (!latestQuote) {
      console.log('📭 No cache found');
      return false;
    }
    
    // Access the timestamp - Sequelize converts snake_case to camelCase
    const createdAt = latestQuote.createdAt || latestQuote.created_at;
    const now = new Date();
    const cacheAge = now.getTime() - new Date(createdAt).getTime();
    const isValid = cacheAge < CACHE_DURATION;
    
    console.log(`🕐 Cache age: ${Math.floor(cacheAge / 1000)}s (valid if < 60s)`);
    
    return isValid;
    
  } catch (error) {
    console.error('❌ Error checking cache validity:', error.message);
    console.error('Error details:', error);
    return false;
  }
};

// Get cached quotes from database
export const getCachedQuotes = async () => {
  try {
    // Get the most recent quote to find the latest scraping session
    const latestQuote = await Quote.findOne({
      order: [['created_at', 'DESC']]
    });
    
    if (!latestQuote) {
      return [];
    }
    
    // Get the timestamp
    const latestTime = latestQuote.createdAt || latestQuote.created_at;
    const timeWindow = new Date(new Date(latestTime).getTime() - 2000); // 2 seconds before
    
    // Get all quotes from the same scraping session
    const quotes = await Quote.findAll({
      where: {
        created_at: {
          [Op.gte]: timeWindow
        }
      },
      order: [['id', 'ASC']],
      limit: 3
    });
    
    console.log(`✅ Retrieved ${quotes.length} quotes from cache`);
    
    return quotes.map(q => ({
      buy_price: parseFloat(q.buy_price),
      sell_price: parseFloat(q.sell_price),
      source: q.source
    }));
    
  } catch (error) {
    console.error('❌ Error getting cached quotes:', error.message);
    return [];
  }
};

// Save fresh quotes to database
export const saveFreshQuotes = async (quotes) => {
  try {
    if (!quotes || quotes.length === 0) {
      console.log('⚠️  No quotes to save');
      return [];
    }
    
    // Save all quotes to database
    const savedQuotes = await Promise.all(
      quotes.map(quote => 
        Quote.create({
          buy_price: quote.buy_price,
          sell_price: quote.sell_price,
          source: quote.source,
          currency_pair: 'USD-ARS'
        })
      )
    );
    
    console.log(`✅ Saved ${savedQuotes.length} quotes to database`);
    
    return quotes;
    
  } catch (error) {
    console.error('❌ Error saving quotes:', error.message);
    return quotes;
  }
};

// Main function: Get quotes (from cache or fresh scrape)
export const getQuotes = async () => {
  try {
    console.log('\n🔍 Checking cache...');
    
    const cacheValid = await isCacheValid();
    
    if (cacheValid) {
      console.log('✅ Using cached data\n');
      return await getCachedQuotes();
    }
    
    console.log('🔄 Cache expired or empty, scraping fresh data...\n');
    
    const freshQuotes = await scrapeAllSources();
    
    if (freshQuotes.length > 0) {
      await saveFreshQuotes(freshQuotes);
    }
    
    return freshQuotes;
    
  } catch (error) {
    console.error('❌ Error in getQuotes:', error.message);
    return [];
  }
};
