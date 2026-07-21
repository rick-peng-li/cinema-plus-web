import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';
import { Button, IconButton } from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import styles from './styles';
import { getUser } from '@/utils/auth';

const UsersToolbar = props => {
  const { classes, className = '', toggleDialog = () => {}, selectedUsers = [], deleteUser = () => {}, users = [] } = props;
  const rootClassName = classNames(classes.root, className);
  
  const currentUser = getUser();
  const currentRole = currentUser?.role || 'user';
  
  const roleHierarchy = {
    superadmin: 3,
    admin: 2,
    user: 1
  };

  const currentLevel = roleHierarchy[currentRole];

  const canDeleteSelected = () => {
    if (currentLevel < 2 || selectedUsers.length === 0) return false;
    
    return selectedUsers.every(userId => {
      const user = users.find(u => u._id === userId);
      if (!user) return false;
      if (user.role === 'superadmin') return false;
      return currentLevel > roleHierarchy[user.role];
    });
  };

  const canEditSelected = () => {
    if (selectedUsers.length !== 1 || currentLevel < 2) return false;
    
    const userId = selectedUsers[0];
    const user = users.find(u => u._id === userId);
    if (!user) return false;
    if (user.role === 'superadmin' && currentRole !== 'superadmin') return false;
    return currentLevel >= roleHierarchy[user.role];
  };

  return (
    <div className={rootClassName}>
      <div className={classes.row}>
        <div>
          {currentLevel >= 2 && selectedUsers.length > 0 && (
            <IconButton className={classes.deleteButton} onClick={deleteUser}>
              <DeleteIcon />
            </IconButton>
          )}
          <Button
            onClick={toggleDialog}
            color="primary"
            size="small"
            variant="outlined">
            {canEditSelected() ? 'Edit' : 'Add'}
          </Button>
        </div>
      </div>
    </div>
  );
};

UsersToolbar.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.object.isRequired,
  selectedUsers: PropTypes.array,
  users: PropTypes.array,
  toggleDialog: PropTypes.func,
  deleteUser: PropTypes.func
};

export default withStyles(styles)(UsersToolbar);