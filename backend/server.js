require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const translateRoutes = require('./routes/translate.routes');
const captionRoutes = require('./routes/caption.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'translator-backend' }));

app.use('/api/translate', translateRoutes);
app.use('/api/caption', captionRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Translator API running on http://localhost:${PORT}`));
