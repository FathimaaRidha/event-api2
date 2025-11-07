const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());  // Enabling CORS for frontend

const eventsFilePath = path.join(__dirname, 'data', 'events.json');

// Helper function to read events from the file
function readEvents() {
  try {
    const data = fs.readFileSync(eventsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Task 1: Create a new event (POST)
app.post('/api/events', (req, res) => {
  const { title, description, date, location, maxAttendees } = req.body;

  if (!title || !date || !location || !maxAttendees) {
    return res.status(400).json({ error: 'All fields except description are required.' });
  }

  if (typeof maxAttendees !== 'number' || maxAttendees <= 0) {
    return res.status(400).json({ error: 'maxAttendees must be a positive integer.' });
  }

  const newEvent = {
    eventId: `EVT-${Date.now()}`,
    title,
    description: description || '',
    date,
    location,
    maxAttendees,
    currentAttendees: 0,
    status: 'upcoming',
  };

  const events = readEvents();
  events.push(newEvent);

  fs.writeFileSync(eventsFilePath, JSON.stringify(events, null, 2));
  res.status(201).json(newEvent);
});

// Task 2: Get all events (GET)
app.get('/api/events', (req, res) => {
  const events = readEvents();
  res.json(events);
});

// Server listening on a dynamic port
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
