// src/utils/calculator.js

// Calculate average buy and sell prices
export const calculateAverage = (quotes) => {
  if (!quotes || quotes.length === 0) {
    return null;
  }
  
  const totalBuy = quotes.reduce((sum, q) => sum + parseFloat(q.buy_price), 0);
  const totalSell = quotes.reduce((sum, q) => sum + parseFloat(q.sell_price), 0);
  
  return {
    average_buy_price: parseFloat((totalBuy / quotes.length).toFixed(2)),
    average_sell_price: parseFloat((totalSell / quotes.length).toFixed(2))
  };
};

// Calculate slippage for each quote against the average
export const calculateSlippage = (quotes) => {
  if (!quotes || quotes.length === 0) {
    return [];
  }
  
  const average = calculateAverage(quotes);
  
  return quotes.map(quote => {
    const buySlippage = ((parseFloat(quote.buy_price) - average.average_buy_price) / average.average_buy_price);
    const sellSlippage = ((parseFloat(quote.sell_price) - average.average_sell_price) / average.average_sell_price);
    
    return {
      buy_price_slippage: parseFloat(buySlippage.toFixed(4)),
      sell_price_slippage: parseFloat(sellSlippage.toFixed(4)),
      source: quote.source
    };
  });
};
