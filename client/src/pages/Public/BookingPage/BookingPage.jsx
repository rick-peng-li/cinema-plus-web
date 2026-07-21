import React, { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Grid, Container, CircularProgress, Typography, Box } from '@mui/material';
import { withStyles } from '@mui/styles';
import {
  getMovie,
  getCinemasUserModeling,
  getCinema,
  getCinemas,
  getShowtimes,
  getReservations,
  getSuggestedReservationSeats,
  setSelectedSeats,
  setSelectedCinema,
  setSelectedDate,
  setSelectedTime,
  setInvitation,
  toggleLoginPopup,
  showInvitationForm,
  resetCheckout,
  setAlert,
  addReservation,
  setSuggestedSeats,
  setQRCode
} from '@/store/actions';
import { ResponsiveDialog } from '@/components';
import LoginForm from '@/pages/Public/Login/components/LoginForm';
import styles from './styles';
import MovieInfo from './components/MovieInfo/MovieInfo';
import BookingForm from './components/BookingForm/BookingForm';
import BookingSeats from './components/BookingSeats/BookingSeats';
import BookingCheckout from './components/BookingCheckout/BookingCheckout';
import BookingInvitation from './components/BookingInvitation/BookingInvitation';

import jsPDF from 'jspdf';

const BookingPage = ({ classes }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const didSetSuggestion = useRef(false);
  const [loading, setLoading] = useState(true);
  
  const user = useSelector(state => state.authState?.user);
  const isAuth = useSelector(state => state.authState?.isAuthenticated);
  const movie = useSelector(state => state.movieState?.selectedMovie);
  const cinema = useSelector(state => state.cinemaState?.selectedCinema);
  const cinemas = useSelector(state => state.cinemaState?.cinemas || []);
  const allShowtimes = useSelector(state => state.showtimeState?.showtimes || []);
  const reservations = useSelector(state => state.reservationState?.reservations || []);
  const selectedSeats = useSelector(state => state.checkoutState?.selectedSeats || []);
  const suggestedSeat = useSelector(state => state.checkoutState?.suggestedSeat || []);
  const selectedCinema = useSelector(state => state.checkoutState?.selectedCinema);
  const selectedDate = useSelector(state => state.checkoutState?.selectedDate);
  const selectedTime = useSelector(state => state.checkoutState?.selectedTime);
  const showLoginPopup = useSelector(state => state.checkoutState?.showLoginPopup);
  const showInvitation = useSelector(state => state.checkoutState?.showInvitation);
  const invitations = useSelector(state => state.checkoutState?.invitations || {});
  const QRCode = useSelector(state => state.checkoutState?.QRCode);
  const suggestedSeats = useSelector(state => state.reservationState?.suggestedSeats);

  const showtimes = allShowtimes.filter(showtime => showtime.movieId === id);

  useEffect(() => {
    setLoading(true);
    
    const fetchData = async () => {
      await dispatch(getMovie(id));
      await (user ? dispatch(getCinemasUserModeling(user.username)) : dispatch(getCinemas()));
      await dispatch(getShowtimes());
      await dispatch(getReservations());
      if (user) await dispatch(getSuggestedReservationSeats(user.username));
      setLoading(false);
    };
    
    fetchData();
  }, [id, user, dispatch]);

  useEffect(() => {
    if (selectedCinema && selectedDate) {
      dispatch(getCinema(selectedCinema));
    }
  }, [selectedCinema, selectedDate, dispatch]);

  const jsPdfGenerator = () => {
    const doc = new jsPDF();
    doc.setFont('helvetica');
    doc.setFontType('bold');
    doc.setFontSize(22);
    doc.text(movie.title, 20, 20);
    doc.setFontSize(16);
    doc.text(cinema.name, 20, 30);
    doc.text(
      `Date: ${new Date(selectedDate).toLocaleDateString()} - Time: ${selectedTime}`,
      20,
      40
    );
    doc.addImage(QRCode, 'JPEG', 15, 40, 160, 160);
    doc.save(`${movie.title}-${cinema.name}.pdf`);
  };

  const onSelectSeat = (row, seat) => {
    const seats = [...cinema.seats];
    const newSeats = [...seats];
    if (seats[row][seat] === 1) {
      newSeats[row][seat] = 1;
    } else if (seats[row][seat] === 2) {
      newSeats[row][seat] = 0;
    } else if (seats[row][seat] === 3) {
      newSeats[row][seat] = 2;
    } else {
      newSeats[row][seat] = 2;
    }
    dispatch(setSelectedSeats([row, seat]));
  };

  const bookSeats = () => {
    if (!cinema) return [];
    const seats = [...cinema.seats];

    if (selectedSeats.length === 0) return [];

    const bookedSeats = seats
      .map(row =>
        row.map((seat, i) => (seat === 2 ? i : -1)).filter(seat => seat !== -1)
      )
      .map((seats, i) => (seats.length ? seats.map(seat => [i, seat]) : -1))
      .filter(seat => seat !== -1)
      .reduce((a, b) => a.concat(b));

    return bookedSeats;
  };

  const onFilterCinema = () => {
    const initialReturn = { uniqueCinemas: [], uniqueTimes: [] };
    if (!showtimes || !cinemas) return initialReturn;

    const uniqueCinemasId = showtimes
      .filter(showtime =>
        selectedTime ? showtime.startAt === selectedTime : true
      )
      .map(showtime => showtime.cinemaId)
      .filter((value, index, self) => self.indexOf(value) === index);

    const uniqueCinemas = cinemas.filter(cinema =>
      uniqueCinemasId.includes(cinema._id)
    );

    const uniqueTimes = showtimes
      .filter(showtime =>
        selectedCinema ? selectedCinema === showtime.cinemaId : true
      )
      .map(showtime => showtime.startAt)
      .filter((value, index, self) => self.indexOf(value) === index)
      .sort(
        (a, b) => new Date('1970/01/01 ' + a) - new Date('1970/01/01 ' + b)
      );

    return { ...initialReturn, uniqueCinemas, uniqueTimes };
  };

  const onGetReservedSeats = () => {
    if (!cinema) return [];
    const newSeats = [...cinema.seats];

    const filteredReservations = reservations.filter(
      reservation =>
        new Date(reservation.date).toLocaleDateString() ===
          new Date(selectedDate).toLocaleDateString() &&
        reservation.startAt === selectedTime
    );
    if (filteredReservations.length && selectedDate && selectedTime) {
      const reservedSeats = filteredReservations
        .map(reservation => reservation.seats)
        .reduce((a, b) => a.concat(b));
      reservedSeats.forEach(([row, seat]) => (newSeats[row][seat] = 1));
      return newSeats;
    }
    return newSeats;
  };

  const checkSeats = (indexArr, seats, numberOfTickets) => {
    for (let i = indexArr[0]; i < indexArr[1]; i++) {
      for (let seat in seats[i]) {
        let seatNum = Number(seat);

        if (
          !seats[i][seatNum] &&
          seatNum + (numberOfTickets - 1) <= seats[i].length
        ) {
          let statusAvailability = [];
          for (let y = 1; y < numberOfTickets; y++) {
            if (!seats[i][seatNum + y]) {
              statusAvailability.push(true);
            } else {
              statusAvailability.push(false);
            }
          }
          if (statusAvailability.every(Boolean)) return [i, seatNum];
        }
      }
    }
    return null;
  };

  const getSeat = (suggested, seats, numberOfTickets) => {
    for (let i = suggested[1]; i < suggested[1] + numberOfTickets; i++) {
      const seat = [suggested[0], i];
      dispatch(setSuggestedSeats(seat));
    }
  };

  const onGetSuggestedSeats = (seats, suggestedSeats) => {
    const { numberOfTickets, positions } = suggestedSeats;

    const positionsArray = Object.keys(positions).map(key => {
      return [String(key), positions[key]];
    });

    positionsArray.sort((a, b) => {
      return b[1] - a[1];
    });

    if (positionsArray.every(position => position[1] === 0)) return;

    const step = Math.round(seats.length / 3);
    let indexArr = [];
    let suggested;
    for (let position of positionsArray) {
      switch (position[0]) {
        case 'front':
          indexArr = [0, step];
          suggested = checkSeats(indexArr, seats, numberOfTickets);
          break;
        case 'center':
          indexArr = [step, step * 2];
          suggested = checkSeats(indexArr, seats, numberOfTickets);
          break;
        case 'back':
          indexArr = [step * 2, step * 3];
          suggested = checkSeats(indexArr, seats, numberOfTickets);
          break;
        default:
          break;
      }
      if (suggested) {
        getSeat(suggested, seats, numberOfTickets);
        break;
      }
    }
  };

  const onChangeCinema = event => dispatch(setSelectedCinema(event.target.value));
  const onChangeDate = date => dispatch(setSelectedDate(date));
  const onChangeTime = event => dispatch(setSelectedTime(event.target.value));

  const createInvitations = () => {
    const invArray = Object.keys(invitations)
      .map(key => ({
        to: invitations[key],
        host: user.name,
        movie: movie.title,
        time: selectedTime,
        date: new Date(selectedDate).toDateString(),
        cinema: cinema.name,
        image: cinema.image,
        seat: key
      }))
      .filter(inv => inv.to !== '');
    return invArray;
  };

  const sendInvitations = async () => {
    const invitations = createInvitations();
    if (!invitations) return;
    try {
      const token = localStorage.getItem('jwtToken');
      const url = '/invitations';
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(invitations)
      });
      if (response.ok) {
        dispatch(resetCheckout());
        dispatch(setAlert('invitations Send', 'success', 5000));
        return { status: 'success', message: 'invitations Send' };
      }
    } catch (error) {
      dispatch(setAlert(error.message, 'error', 5000));
      return {
        status: 'error',
        message: ' invitations have not send, try again.'
      };
    }
  };

  const setSuggestionSeats = (seats, suggestedSeats) => {
    suggestedSeats.forEach(suggestedSeat => {
      seats[suggestedSeat[0]][suggestedSeat[1]] = 3;
    });
    return seats;
  };

  const checkout = async () => {
    if (selectedSeats.length === 0) return;
    if (!isAuth) return dispatch(toggleLoginPopup());

    const response = await dispatch(addReservation({
      date: selectedDate,
      startAt: selectedTime,
      seats: bookSeats(),
      ticketPrice: cinema.ticketPrice,
      total: selectedSeats.length * cinema.ticketPrice,
      movieId: movie._id,
      cinemaId: cinema._id,
      username: user.username,
      phone: user.phone
    }));
    if (response.status === 'success') {
      const { data } = response;
      dispatch(setQRCode(data.QRCode));
      dispatch(getReservations());
      dispatch(showInvitationForm());
    }
  };

  const { uniqueCinemas, uniqueTimes } = onFilterCinema();
  let seats = onGetReservedSeats();
  if (suggestedSeats && selectedTime && !suggestedSeat.length) {
    onGetSuggestedSeats(seats, suggestedSeats);
  }
  if (suggestedSeat.length && !didSetSuggestion.current) {
    seats = setSuggestionSeats(seats, suggestedSeat);
    didSetSuggestion.current = true;
  }

  if (loading) {
    return (
      <Container maxWidth="xl">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container maxWidth="xl">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
          <Typography variant="h4">Movie not found</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" className={classes.container}>
      <Grid container spacing={2} style={{ height: '100%' }}>
        <MovieInfo movie={movie} />
        <Grid item lg={9} xs={12} md={12}>
          <BookingForm
            cinemas={uniqueCinemas}
            times={uniqueTimes}
            showtimes={showtimes}
            selectedCinema={selectedCinema}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onChangeCinema={onChangeCinema}
            onChangeDate={onChangeDate}
            onChangeTime={onChangeTime}
          />
          {showInvitation && !!selectedSeats.length && (
            <BookingInvitation
              selectedSeats={selectedSeats}
              sendInvitations={sendInvitations}
              ignore={() => dispatch(resetCheckout())}
              invitations={invitations}
              onSetInvitation={(key, value) => dispatch(setInvitation(key, value))}
              onDownloadPDF={jsPdfGenerator}
            />
          )}

          {cinema && selectedCinema && selectedTime && !showInvitation && (
            <>
              <BookingSeats
                seats={seats}
                onSelectSeat={(indexRow, index) => onSelectSeat(indexRow, index)}
              />
              <BookingCheckout
                user={user}
                ticketPrice={cinema.ticketPrice}
                seatsAvailable={cinema.seatsAvailable}
                selectedSeats={selectedSeats.length}
                onBookSeats={checkout}
              />
            </>
          )}
        </Grid>
      </Grid>
      <ResponsiveDialog
        id="Edit-cinema"
        open={showLoginPopup}
        handleClose={() => dispatch(toggleLoginPopup())}
        maxWidth="sm">
        <LoginForm />
      </ResponsiveDialog>
    </Container>
  );
};

export default withStyles(styles)(BookingPage);