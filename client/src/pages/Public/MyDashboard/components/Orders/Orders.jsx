import React, { useState } from 'react';
import { makeStyles } from '@mui/styles';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TablePagination,
  Typography,
  Paper,
  Button,
  Chip,
  Box
} from '@mui/material';
import { Portlet, PortletContent } from '@/components';
import { Link } from 'react-router-dom';

const useStyles = makeStyles(theme => ({
  root: {
    padding: theme.spacing(4)
  },
  title: {
    marginBottom: theme.spacing(3),
    color: theme.palette?.text?.primary || '#1E293B'
  },
  tableRow: {
    '&:hover': {
      backgroundColor: theme.palette?.action?.hover || '#F1F5F9'
    }
  },
  tableCell: {
    padding: theme.spacing(2)
  },
  statusChip: {
    borderRadius: 4
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(10),
    color: theme.palette?.text?.secondary || '#6B7280'
  },
  actionButton: {
    marginRight: theme.spacing(1)
  },
  browseButton: {
    marginTop: theme.spacing(2)
  }
}));

const getStatusColor = status => {
  switch (status) {
    case 'active':
      return 'success';
    case 'completed':
      return 'primary';
    case 'cancelled':
      return 'error';
    default:
      return 'default';
  }
};

const getStatusLabel = status => {
  switch (status) {
    case 'active':
      return 'Active';
    case 'completed':
      return 'Completed';
    case 'cancelled':
      return 'Cancelled';
    default:
      return 'Pending';
  }
};

export default function Orders({ reservations, movies, cinemas }) {
  const classes = useStyles();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(event.target.value);
  };

  const onFindAttr = (id, list, attr) => {
    const item = list.find(item => item._id === id);
    return item ? item[attr] : `Not ${attr} Found`;
  };

  if (!reservations || reservations.length === 0) {
    return (
      <div className={classes.root}>
        <Typography variant="h4" className={classes.title}>
          My Orders
        </Typography>
        <Paper className={classes.emptyState}>
          <Typography variant="h6">No orders found</Typography>
          <Typography variant="body1">Book your first movie ticket now!</Typography>
          <Button className={classes.browseButton} color="primary" variant="contained" component={Link} to="/movie/category/nowShowing">
            Browse Movies
          </Button>
        </Paper>
      </div>
    );
  }

  return (
    <div className={classes.root}>
      <Typography variant="h4" className={classes.title}>
        My Orders
      </Typography>
      <Portlet>
        <PortletContent noPadding>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell align="left">Movie</TableCell>
                <TableCell align="left">Cinema</TableCell>
                <TableCell align="left">Date</TableCell>
                <TableCell align="left">Time</TableCell>
                <TableCell align="left">Tickets</TableCell>
                <TableCell align="left">Total</TableCell>
                <TableCell align="left">Status</TableCell>
                <TableCell align="left">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reservations
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map(reservation => {
                  const status = new Date(reservation.date) < new Date() ? 'completed' : 'active';
                  return (
                    <TableRow
                      className={classes.tableRow}
                      hover
                      key={reservation._id}>
                      <TableCell className={classes.tableCell}>
                        {onFindAttr(reservation.movieId, movies, 'title')}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {onFindAttr(reservation.cinemaId, cinemas, 'name')}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {new Date(reservation.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {reservation.startAt}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {reservation.seats?.length || 0}
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        {reservation.total} €
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Chip
                          className={classes.statusChip}
                          label={getStatusLabel(status)}
                          color={getStatusColor(status)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell className={classes.tableCell}>
                        <Box display="flex">
                          <Button
                            className={classes.actionButton}
                            variant="contained"
                            color="primary"
                            size="small"
                            component={Link}
                            to={`/checkin/${reservation._id}`}>
                            Check In
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
          <TablePagination
            backIconButtonProps={{
              'aria-label': 'Previous Page'
            }}
            component="div"
            count={reservations.length}
            nextIconButtonProps={{
              'aria-label': 'Next Page'
            }}
            onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
            page={page}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </PortletContent>
      </Portlet>
    </div>
  );
}