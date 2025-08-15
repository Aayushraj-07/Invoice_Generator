import path from 'path';

export const env = {
  PORT: Number(process.env.PORT) || 4000,
  JWT_SECRET: process.env.JWT_SECRET || 'dev',
  MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/invoice',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  INVOICE_CSS_PATH: process.env.INVOICE_CSS_PATH || path.join(__dirname, 'pdf', 'invoice.generated.css')
};
