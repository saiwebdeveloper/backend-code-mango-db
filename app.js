
const express = require('express');
const cors = require('cors');

const studentRoutes = require('./routes/students');
const resultRoutes = require('./routes/results');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || '*'
}));

app.use(express.json());

app.use('/api/students', studentRoutes);
app.use('/api/results', resultRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Student Results API is running' });
});

module.exports = app;
