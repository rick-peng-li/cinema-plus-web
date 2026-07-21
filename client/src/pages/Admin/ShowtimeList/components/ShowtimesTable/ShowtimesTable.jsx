import React, { useState } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';
import {
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  TablePagination,
  IconButton
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, Info as InfoIcon } from '@mui/icons-material';

import { Portlet, PortletContent } from '@/components';
import styles from './styles';

const ShowtimesTable = ({ classes, className = '', showtimes = [], onSelectShowtime = () => {}, selectedShowtimes = [], selectAllShowtimes = () => {}, onEdit = () => {}, onDelete = () => {}, onView = () => {} }) => {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(event.target.value);
  };

  const rootClassName = classNames(classes.root, className);

  return (
    <Portlet className={rootClassName}>
      <PortletContent noPadding>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="left">
                <Checkbox
                  checked={selectedShowtimes.length === showtimes.length}
                  color="primary"
                  indeterminate={
                    selectedShowtimes.length > 0 &&
                    selectedShowtimes.length < showtimes.length
                  }
                  onChange={selectAllShowtimes}
                />
                ID
              </TableCell>
              <TableCell align="left">Movie</TableCell>
              <TableCell align="left">Cinema</TableCell>
              <TableCell align="left">Start Date</TableCell>
              <TableCell align="left">End Date</TableCell>
              <TableCell align="left">Time</TableCell>
              <TableCell align="left">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {showtimes
              .filter(showtime => showtime)
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map(showtime => (
                <TableRow
                  className={classes.tableRow}
                  hover
                  key={showtime._id}
                  selected={selectedShowtimes.indexOf(showtime._id) !== -1}>
                  <TableCell className={classes.tableCell}>
                    <div className={classes.tableCellInner}>
                      <Checkbox
                        checked={
                          selectedShowtimes.indexOf(showtime._id) !== -1
                        }
                        color="primary"
                        onChange={() => onSelectShowtime(showtime._id)}
                        value="true"
                      />
                      <Typography
                        className={classes.nameText}
                        variant="body1">
                        {showtime._id}
                      </Typography>
                    </div>
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {showtime.movieId && showtime.movieId.title ? showtime.movieId.title : showtime.movieId}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {showtime.cinemaId && showtime.cinemaId.name ? showtime.cinemaId.name : showtime.cinemaId}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {moment(showtime.startDate).format('DD/MM/YYYY')}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {moment(showtime.endDate).format('DD/MM/YYYY')}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {showtime.startAt}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    <IconButton size="small" onClick={() => onView(showtime)}>
                      <InfoIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => onEdit(showtime)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => onDelete(showtime._id)}>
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
          count={showtimes.length}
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

ShowtimesTable.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.object.isRequired,
  showtimes: PropTypes.array.isRequired,
  onSelectShowtime: PropTypes.func,
  selectedShowtimes: PropTypes.array,
  selectAllShowtimes: PropTypes.func,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onView: PropTypes.func
};



export default withStyles(styles)(ShowtimesTable);