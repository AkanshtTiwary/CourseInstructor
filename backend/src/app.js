// const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const courseRoutes = require('./routes/courseRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// Allow requests from all origins
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/courses', courseRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;