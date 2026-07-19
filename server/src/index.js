import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import dotenv from 'dotenv';
dotenv.config({ path: path.join(__dirname, '../.env') });

import './db/mongoose.js';

import userRouter from './routes/users.js';
import movieRouter from './routes/movies.js';
import cinemaRouter from './routes/cinema.js';
import showtimeRouter from './routes/showtime.js';
import reservationRouter from './routes/reservation.js';
import invitationsRouter from './routes/invitations.js';

const app = express();
app.disable('x-powered-by');
const port = process.env.PORT || 8080;

app.use(express.static(path.join(__dirname, '../../client/dist')));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use(express.json());

app.use(userRouter);
app.use(movieRouter);
app.use(cinemaRouter);
app.use(showtimeRouter);
app.use(reservationRouter);
app.use(invitationsRouter);

app.get('/*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../client/dist/index.html'));
});

app.listen(port, () => console.log(`app is running in PORT: ${port}`));