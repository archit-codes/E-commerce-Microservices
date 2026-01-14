const Order = require('../models/Order');
const amqp = require('amqplib');

const createOrder = async (req, res) => {
  try {
    const { userId, products, total } = req.body;
    const order = new Order({ userId, products, total });
    const saved = await order.save();

    // publish to RabbitMQ
    const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://rabbitmq:5672';
    const conn = await amqp.connect(RABBITMQ_URL);
    const ch = await conn.createChannel();
    const q = 'orders';
    await ch.assertQueue(q, { durable: true });
    ch.sendToQueue(q, Buffer.from(JSON.stringify({ event: 'order_created', order: saved })), { persistent: true });
    await ch.close();
    await conn.close();

    res.status(201).json(saved);
  } catch (err) {
    console.error('createOrder error', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { createOrder, getOrders };
