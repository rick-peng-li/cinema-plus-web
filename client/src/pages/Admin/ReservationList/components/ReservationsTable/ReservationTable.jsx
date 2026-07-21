import React, { useState } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TablePagination,
  IconButton
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, Info as InfoIcon, CheckCircle as CheckCircleIcon } from '@mui/icons-material';

import { Portlet, PortletContent } from '@/components';
import styles from './styles';

const ReservationsTable = ({ classes, className = '', reservations = [], movies = [], cinemas = [], onEdit = () => {}, onDelete = () => {}, onView = () => {}, onCheckin = () => {} }) => {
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

  const rootClassName = classNames(classes.root, className);

  return (
    <Portlet className={rootClassName}>
      <PortletContent noPadding>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="left">User</TableCell>
              <TableCell align="left">Phone</TableCell>
              <TableCell align="left">Start At</TableCell>
              <TableCell align="left">Movie</TableCell>
              <TableCell align="left">Cinema</TableCell>
              <TableCell align="left">Ticket Price</TableCell>
              <TableCell align="left">Total</TableCell>
              <TableCell align="left">Checkin</TableCell>
              <TableCell align="left">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reservations
              .sort((a, b) => new Date(b.date) - new Date(a.date))
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map(reservation => (
                <TableRow
                  className={classes.tableRow}
                  hover
                  key={reservation._id}>
                  <TableCell className={classes.tableCell}>
                    {reservation.username}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {reservation.phone}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {reservation.startAt}
                  </TableCell>

                  <TableCell className={classes.tableCell}>
                    {onFindAttr(reservation.movieId, movies, 'title')}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {onFindAttr(reservation.cinemaId, cinemas, 'name')}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {reservation.ticketPrice}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {reservation.total}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {reservation.checkin ? 'yes' : 'no'}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    <IconButton size="small" onClick={() => onView(reservation)}>
                      <InfoIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => onEdit(reservation)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                    {!reservation.checkin && (
                      <IconButton size="small" onClick={() => onCheckin(reservation._id)} color="primary">
                        <CheckCircleIcon fontSize="small" />
                      </IconButton>
                    )}
                    <IconButton size="small" onClick={() => onDelete(reservation._id)} color="error">
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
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
  );
};

ReservationsTable.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.object.isRequired,
  reservations: PropTypes.array.isRequired,
  movies: PropTypes.array.isRequired,
  cinemas: PropTypes.array.isRequired,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onView: PropTypes.func,
  onCheckin: PropTypes.func
};



export default withStyles(styles)(ReservationsTable);