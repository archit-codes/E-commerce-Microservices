const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const orderRoutes = require('./routes/orderRoutes');
const startConsumer = require('./utils/consumer');

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/orderdb';

mongoose.connect(MONGO_URI).then(() => {
  console.log('Order service connected to MongoDB');
}).catch(err => {
  console.error('Order service MongoDB connection error:', err);
  process.exit(1);
});

app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => res.send('Order service running'));

app.listen(PORT, () => {
  console.log(`Order service running on port ${PORT}`);
  // start RabbitMQ consumer once server is up
  startConsumer(process.env.RABBITMQ_URL || 'amqp://rabbitmq:5672');
});
