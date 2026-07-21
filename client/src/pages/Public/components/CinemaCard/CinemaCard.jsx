import React from 'react';
import classNames from 'classnames';
import { makeStyles } from '@mui/styles';
import { Typography, IconButton } from '@mui/material';
import { Paper } from '@/components';
import { EventSeat, AttachMoney, Edit as EditIcon, Delete as DeleteIcon, Info as InfoIcon } from '@mui/icons-material';

const useStyles = makeStyles(theme => ({
  root: {
    maxWidth: '100%',
    paddingBottom: theme.spacing(2),
    cursor: 'pointer',
    position: 'relative'
  },
  imageWrapper: {
    height: '200px',
    margin: '0 auto',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  image: {
    width: '100%',
    height: '100%',
    'object-fit': 'cover'
  },
  details: { padding: theme.spacing(3) },
  name: {
    fontSize: '18px',
    lineHeight: '21px',
    marginTop: theme.spacing(2),
    textTransform: 'capitalize'
  },
  city: {
    lineHeight: '16px',
    height: theme.spacing(4),
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    color: theme.palette.text.secondary,
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(2)
  },
  stats: {
    display: 'flex',
    alignItems: 'center',
    paddingTop: theme.spacing(1),
    paddingLeft: theme.spacing(3)
  },
  eventIcon: {
    color: theme.palette.text.secondary
  },
  eventText: {
    marginLeft: theme.spacing(1),
    color: theme.palette.text.secondary
  },
  actions: {
    position: 'absolute',
    top: theme.spacing(1),
    right: theme.spacing(1),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
    background: 'rgba(0, 0, 0, 0.5)',
    padding: theme.spacing(1),
    borderRadius: theme.spacing(1)
  },
  actionButton: {
    color: theme.palette.common.white,
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.1)'
    }
  }
}));

function CinemaCard(props) {
  const classes = useStyles(props);
  const { className, cinema, onEdit, onDelete, onView } = props;
  const cinemaImage =
    cinema && cinema.image
      ? cinema.image
      : 'https://source.unsplash.com/featured/?cinema';

  const rootClassName = classNames(classes.root, className);
  return (
    <Paper className={rootClassName}>
      <div className={classes.actions}>
        {onView && (
          <IconButton className={classes.actionButton} onClick={(e) => { e.stopPropagation(); onView(cinema); }}>
            <InfoIcon fontSize="small" />
          </IconButton>
        )}
        {onEdit && (
          <IconButton className={classes.actionButton} onClick={(e) => { e.stopPropagation(); onEdit(cinema); }}>
            <EditIcon fontSize="small" />
          </IconButton>
        )}
        {onDelete && (
          <IconButton className={classes.actionButton} onClick={(e) => { e.stopPropagation(); onDelete(cinema._id); }}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        )}
      </div>
      <div className={classes.imageWrapper}>
        <img alt="cinema" className={classes.image} src={cinemaImage} />
      </div>
      <div className={classes.details}>
        <Typography className={classes.name} variant="h4">
          {cinema.name}
        </Typography>
        <Typography className={classes.city} variant="body1">
          {cinema.city}
        </Typography>
      </div>
      <div className={classes.stats}>
        <AttachMoney className={classes.eventIcon} />
        <Typography className={classes.eventText} variant="body2">
          {cinema.ticketPrice} <span>&euro;</span> per movie
        </Typography>
      </div>
      <div className={classes.stats}>
        <EventSeat className={classes.eventIcon} />
        <Typography className={classes.eventText} variant="body2">
          {cinema.seatsAvailable} seats Available
        </Typography>
      </div>
    </Paper>
  );
}

export default CinemaCard;
