const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

const playerRoutes = require('./routes/playerRoutes');
const teamRoutes = require('./routes/teamRoutes');
const coachRoutes = require('./routes/coachRoutes');
const matchRoutes = require('./routes/matchRoutes');
const stadiumRoutes = require('./routes/stadiumRoutes');

app.use('/api/players', playerRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/coaches', coachRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/stadiums', stadiumRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});