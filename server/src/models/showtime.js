import mongoose from 'mongoose';

const showtimeSchema = new mongoose.Schema({
  startAt: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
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

const Showtime = mongoose.model('Showtime', showtimeSchema);

export default Showtime;