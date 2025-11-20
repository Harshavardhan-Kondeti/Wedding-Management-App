const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables first before importing models
dotenv.config();

const { sequelize } = require('./models');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Wedding Booking Platform API is running');
});

const authRoutes = require('./routes/auth');
const vendorRoutes = require('./routes/vendors');

app.use('/api/auth', authRoutes);
app.use('/api/vendors', vendorRoutes);

// Sync Database and Start Server
sequelize.sync({ force: false }) // Set force: true to drop tables on restart
  .then(() => {
    console.log('Database connected and synced');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Unable to connect to the database:', err);
  });
