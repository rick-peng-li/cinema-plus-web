import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true
  },
  startAt: {
    type: String,
    required: true
  },
  seats: {
    type: [String],
    required: true
  },
  ticketPrice: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  },
  username: {
    type: String,
    required: true
  },
  phone: {
    type: String
  },
  checkin: {
    type: Boolean,
    default: false
  },
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Movie'
  },
  cinemaId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Cinema'
  }
});

const Reservation = mongoose.model('Reservation', reservationSchema);

export default Reservation;