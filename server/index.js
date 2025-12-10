const express = require('express');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
// Allow cross-origin requests for local development between client (Vite) and server
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept'
  );
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Mock data for destinations and trips
const destinations = [
  { id: 1, name: 'Paris', country: 'France', highlights: ['Eiffel Tower', 'Louvre Museum'] },
  { id: 2, name: 'Kyoto', country: 'Japan', highlights: ['Fushimi Inari', 'Kiyomizu-dera'] },
  { id: 3, name: 'Vancouver', country: 'Canada', highlights: ['Stanley Park', 'Granville Island'] },
];

const trips = [
  {
    id: 101,
    userId: 'demo-user',
    destinationId: 1,
    title: 'Spring in Paris',
    startDate: '2025-04-12',
    endDate: '2025-04-19',
    notes: 'Book Louvre tickets in advance',
  },
  {
    id: 102,
    userId: 'demo-user',
    destinationId: 3,
    title: 'Summer in Vancouver',
    startDate: '2025-07-05',
    endDate: '2025-07-12',
    notes: 'Plan a day trip to Whistler',
  },
];

// Simple health check endpoint to verify server is up
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Travel Planner API is running' });
});

// Return list of travel destinations
app.get('/api/destinations', (req, res) => {
  res.json({ destinations });
});

// Return list of trips for the user (mocked)
app.get('/api/trips', (req, res) => {
  res.json({ trips });
});

// Create a new trip (mock persistence in memory)
app.post('/api/trips', (req, res) => {
  const { title, startDate, endDate, destinationId, notes } = req.body || {};

  if (!title || !startDate || !endDate || !destinationId) {
    return res.status(400).json({ message: 'Missing required trip fields.' });
  }

  const newTrip = {
    id: Date.now(),
    userId: 'demo-user',
    destinationId,
    title,
    startDate,
    endDate,
    notes: notes || '',
  };

  trips.push(newTrip);
  res.status(201).json({ trip: newTrip });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

module.exports = app;

