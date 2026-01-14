const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const userDashboard = require('./routes/userDashboard');
const adminDashboard = require('./routes/adminDashboard');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dashboard/user', userDashboard);
app.use('/api/dashboard/admin', adminDashboard);

app.get('/', (req, res) => res.send('User service running'));

app.listen(PORT, () => {
  console.log(`User service running on port ${PORT}`);
});
