# Currency Exchange API 💱

A Node.js backend API that provides real-time USD to ARS (Argentine Peso) exchange rates by scraping data from multiple sources with intelligent caching.

## 🚀 Features

- **Multi-Source Scraping**: Aggregates exchange rates from 3 different sources
- **Smart Caching**: 60-second cache mechanism to minimize scraping overhead
- **RESTful API**: Three endpoints for quotes, averages, and slippage analysis
- **PostgreSQL Database**: Persistent storage for cached quotes
- **Error Handling**: Graceful fallbacks when sources are unavailable

## 📋 API Endpoints

### 1. GET `/quotes`
Returns current exchange rates from all sources.

**Response:**
[
{
  "buy_price": 1164.49,
  "sell_price": 1183.51,
  "source": "https://www.ambito.com/contenidos/dolar.html"
},
{
  "buy_price": 1425.00,
  "sell_price": 1445.00,
  "source": "https://www.dolarhoy.com"
},
{
  "buy_price": 1161.52,
  "sell_price": 1183.15,
  "source": "https://www.cronista.com/MercadosOnline/moneda.html?id=ARSB"
}
]


### 2. GET `/average`
Returns the average buy and sell prices across all sources.

**Response:**
{
"average_buy_price": 1250.34,
"average_sell_price": 1270.55
}


### 3. GET `/slippage`
Returns the percentage difference of each source's prices from the average.

**Response:**
[
{
"buy_price_slippage": -0.0123,
"sell_price_slippage": 0.0045,
"source": "https://www.ambito.com/contenidos/dolar.html"
},
{
"buy_price_slippage": 0.0234,
"sell_price_slippage": -0.0012,
"source": "https://www.dolarhoy.com"
},
{
"buy_price_slippage": -0.0011,
"sell_price_slippage": -0.0033,
"source": "https://www.cronista.com/MercadosOnline/moneda.html?id=ARSB"
}
]


## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Sequelize** - ORM
- **Axios** - HTTP client for web scraping
- **Cheerio** - HTML parser

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database

### Setup

1. **Clone the repository**
git clone <your-repo-url>
cd currency-exchange-api


2. **Install dependencies**
npm install


3. **Configure environment variables**

Create a `.env` file in the root directory:
DATABASE_URL=postgresql://username:password@host:5432/database_name
PORT=3000
NODE_ENV=development
DB_LOGGING=false


4. **Start the server**
npm start


For development with auto-reload:
npm run dev


## 🗂️ Project Structure
currency-exchange-api/
├── src/
│ ├── config/
│ │ └── database.js # Database configuration
│ ├── controllers/
│ │ └── currencyController.js # Route handlers
│ ├── models/
│ │ └── Quote.js # Database model
│ ├── routes/
│ │ └── currencyRoutes.js # API routes
│ ├── services/
│ │ ├── scraperService.js # Web scraping logic
│ │ └── cacheService.js # Cache management
│ ├── utils/
│ │ └── calculator.js # Math utilities
│ └── app.js # Express app setup
├── .env # Environment variables
├── .gitignore
├── package.json
├── server.js # Entry point
└── README.md


## 🔄 Caching Strategy

- Quotes are cached in the PostgreSQL database with timestamps
- Cache expires after **60 seconds**
- When cache is valid, data is retrieved from database (fast)
- When cache expires, fresh data is scraped and saved (slower)
- This reduces load on external sources and improves response times

## ⚠️ Known Limitations

- Some sources may block automated requests (403 errors)
- Fallback data is used when scraping fails
- HTML structure changes on source websites may break scrapers
- Limited to USD-ARS exchange rates (Argentina region)

## 🚀 Deployment

This API can be deployed to:
- **Railway** (Recommended)
- **Render**
- **Heroku**

Environment variables must be configured on the deployment platform.

## 📝 License

ISC

## 👤 Author

Your Name

---

**Built as part of a backend development assignment**
