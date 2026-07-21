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
  IconButton,
  Chip
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, Info as InfoIcon } from '@mui/icons-material';

import { Portlet, PortletContent } from '@/components';
import styles from './styles';

const UsersTable = ({ 
  classes, 
  className = '', 
  users = [], 
  selectedUsers = [], 
  onSelect = () => {}, 
  onSelectAll = () => {},
  onEdit = () => {},
  onDelete = () => {},
  onView = () => {},
  currentUserRole = 'user',
  currentUserId = null
}) => {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);

  const roleHierarchy = {
    superadmin: 3,
    admin: 2,
    user: 1
  };

  const canDelete = (userRole, userId) => {
    if (userRole === 'superadmin') return false;
    if (userId === currentUserId) return false;
    const currentLevel = roleHierarchy[currentUserRole];
    const targetLevel = roleHierarchy[userRole];
    return currentLevel > targetLevel;
  };

  const canSelect = (userRole, userId) => {
    if (userRole === 'superadmin') return false;
    if (userId === currentUserId) return false;
    return true;
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(event.target.value);
  };

  const rootClassName = classNames(classes.root, className);

  const getRoleColor = (role) => {
    switch(role) {
      case 'superadmin': return 'error';
      case 'admin': return 'primary';
      default: return 'default';
    }
  };

  const getRoleLabel = (role) => {
    switch(role) {
      case 'superadmin': return 'Super Admin';
      case 'admin': return 'Admin';
      default: return 'User';
    }
  };

  return (
    <Portlet className={rootClassName}>
      <PortletContent noPadding>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="left">
                <Checkbox
                  checked={selectedUsers.length === users.length}
                  color="primary"
                  indeterminate={
                    selectedUsers.length > 0 &&
                    selectedUsers.length < users.length
                  }
                  onChange={onSelectAll}
                />
                Name
              </TableCell>
              <TableCell align="left">Username</TableCell>
              <TableCell align="left">Email</TableCell>
              <TableCell align="left">Role</TableCell>
              <TableCell align="left">Registration date</TableCell>
              <TableCell align="left">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users
              .filter(user => user)
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map(user => (
                <TableRow
                  className={classes.tableRow}
                  hover
                  key={user._id}
                  selected={selectedUsers.indexOf(user._id) !== -1}>
                  <TableCell className={classes.tableCell}>
                    <div className={classes.tableCellInner}>
                      <Checkbox
                        checked={selectedUsers.indexOf(user._id) !== -1}
                        color="primary"
                        onChange={() => onSelect(user._id)}
                        value="true"
                        disabled={!canSelect(user.role, user._id)}
                      />
                      <Typography
                        className={classes.nameText}
                        variant="body1">
                        {user.name}
                      </Typography>
                    </div>
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {user.username}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {user.email}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    <Chip 
                      label={getRoleLabel(user.role)} 
                      color={getRoleColor(user.role)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    {moment(user.createdAt).format('DD/MM/YYYY')}
                  </TableCell>
                  <TableCell className={classes.tableCell}>
                    <IconButton size="small" onClick={() => onView(user)}>
                      <InfoIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => onEdit(user)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                    {canDelete(user.role, user._id) && (
                      <IconButton size="small" onClick={() => onDelete(user._id)} color="error">
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    )}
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
          count={users.length}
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

UsersTable.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.object.isRequired,
  users: PropTypes.array.isRequired,
  selectedUsers: PropTypes.array,
  onSelect: PropTypes.func,
  onSelectAll: PropTypes.func,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onView: PropTypes.func,
  currentUserRole: PropTypes.string,
  currentUserId: PropTypes.string
};

export default withStyles(styles)(UsersTable);