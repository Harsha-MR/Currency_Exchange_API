// src/controllers/currencyController.js
import { getQuotes } from '../services/cacheService.js';
import { calculateAverage, calculateSlippage } from '../utils/calculator.js';

// GET /quotes - Returns array of quotes from 3 sources
export const getQuotesEndpoint = async (req, res) => {
  try {
    const quotes = await getQuotes();
    
    if (quotes.length === 0) {
      return res.status(503).json({
        error: 'Service temporarily unavailable',
        message: 'Unable to retrieve quotes at this time'
      });
    }
    
    res.json(quotes);
    
  } catch (error) {
    console.error('Error in getQuotesEndpoint:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};

// GET /average - Returns average buy and sell prices
export const getAverageEndpoint = async (req, res) => {
  try {
    const quotes = await getQuotes();
    
    if (quotes.length === 0) {
      return res.status(503).json({
        error: 'Service temporarily unavailable',
        message: 'Unable to retrieve quotes at this time'
      });
    }
    
    const average = calculateAverage(quotes);
    
    res.json(average);
    
  } catch (error) {
    console.error('Error in getAverageEndpoint:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};

// GET /slippage - Returns slippage percentages for each source
export const getSlippageEndpoint = async (req, res) => {
  try {
    const quotes = await getQuotes();
    
    if (quotes.length === 0) {
      return res.status(503).json({
        error: 'Service temporarily unavailable',
        message: 'Unable to retrieve quotes at this time'
      });
    }
    
    const slippage = calculateSlippage(quotes);
    
    res.json(slippage);
    
  } catch (error) {
    console.error('Error in getSlippageEndpoint:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};
