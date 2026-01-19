import express from 'express';
import { connectDB } from './db.js';
import dotenv from 'dotenv';
import productRoutes from './routes/product.route.js';
import path from 'path';

dotenv.config();
console.log(process.env.MONGO_URI, 'URI');

const app = express();
app.use(express.json()); //allow us to accept json data in req.body
const __dirname = path.resolve();

app.use('/api/products', productRoutes);

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '/frontend/dist')));
  app.get(/.*/, (req, res) => {
    res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'));
  });

  // app.get('/.*/', (req, res) => {
  //   res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'));
  // });
}

app.listen(5000, () => {
  console.log('Server is running on port 5000');
  connectDB();
});

// app.get('/', (req, res) => {
//   res.send('Hello worlddd');
//   // res.json({ message: 'success' });
// });
