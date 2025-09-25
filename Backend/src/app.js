import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import './config/db.js';
import productsRouter from './routes/products.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'ecommerce-backend' });
});

app.use('/api/products', productsRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

export default app;


