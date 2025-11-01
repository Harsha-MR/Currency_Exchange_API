// src/routes/currencyRoutes.js
import express from 'express';
import { 
  getQuotesEndpoint, 
  getAverageEndpoint, 
  getSlippageEndpoint 
} from '../controllers/currencyController.js';

const router = express.Router();

// Define routes
router.get('/quotes', getQuotesEndpoint);
router.get('/average', getAverageEndpoint);
router.get('/slippage', getSlippageEndpoint);

export default router;
