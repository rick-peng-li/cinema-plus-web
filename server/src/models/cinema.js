import mongoose from 'mongoose';

const cinemaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String
  },
  ticketPrice: {
    type: Number,
    required: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  seats: {
    type: Number,
    required: true
  },
  seatsAvailable: {
    type: Number,
    required: true
  }
});

const Cinema = mongoose.model('Cinema', cinemaSchema);

export default Cinema;