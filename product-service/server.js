const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

connectDB();

app.use(express.json());

app.use('/api/products', productRoutes);

app.get('/', (req, res) => res.send('Product service running'));

app.listen(PORT, () => {
  console.log(`Product service is running on port ${PORT}`);
});