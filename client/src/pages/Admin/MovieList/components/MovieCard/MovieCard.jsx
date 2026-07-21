import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { makeStyles } from '@mui/styles';
import { Typography, IconButton } from '@mui/material';
import { AccessTime as AccessTimeIcon, Edit as EditIcon, Delete as DeleteIcon, Info as InfoIcon } from '@mui/icons-material';
import { Paper } from '@/components';

const useStyles = makeStyles(theme => ({
  root: {
    maxWidth: '100%',
    paddingBottom: theme.spacing(2),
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
  title: {
    fontSize: '18px',
    lineHeight: '21px',
    marginTop: theme.spacing(2),
    textTransform: 'capitalize'
  },
  description: {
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
  updateIcon: {
    color: theme.palette.text.secondary
  },
  updateText: {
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

function MovieCard(props) {
  const classes = useStyles(props);
  const { className, movie, onEdit, onDelete, onView } = props;

  const rootClassName = classNames(classes.root, className);
  return (
    <Paper className={rootClassName}>
      <div className={classes.actions}>
        {onView && (
          <IconButton className={classes.actionButton} onClick={(e) => { e.stopPropagation(); onView(movie); }}>
            <InfoIcon fontSize="small" />
          </IconButton>
        )}
        {onEdit && (
          <IconButton className={classes.actionButton} onClick={(e) => { e.stopPropagation(); onEdit(movie); }}>
            <EditIcon fontSize="small" />
          </IconButton>
        )}
        {onDelete && (
          <IconButton className={classes.actionButton} onClick={(e) => { e.stopPropagation(); onDelete(movie._id); }}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        )}
      </div>
      <div className={classes.imageWrapper}>
        <img alt="movie" className={classes.image} src={movie.image} />
      </div>
      <div className={classes.details}>
        <Typography className={classes.title} variant="h4">
          {movie.title}
        </Typography>
        <Typography className={classes.description} variant="body1">
          {movie.description}
        </Typography>
      </div>
      <div className={classes.stats}>
        <AccessTimeIcon className={classes.updateIcon} />
        <Typography className={classes.updateText} variant="body2">
          {movie.duration} minutes
        </Typography>
      </div>
    </Paper>
  );
}

MovieCard.propTypes = {
  movie: PropTypes.object.isRequired
};

export default MovieCard;
