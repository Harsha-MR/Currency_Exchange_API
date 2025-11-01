// src/models/Quote.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

// Define Quote model
const Quote = sequelize.define('Quote', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  buy_price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  sell_price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  source: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  currency_pair: {
    type: DataTypes.STRING(10),
    allowNull: false,
    defaultValue: 'USD-ARS'
  }
}, {
  tableName: 'quotes',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['created_at']
    },
    {
      fields: ['currency_pair']
    }
  ]
});

export default Quote;
