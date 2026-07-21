import React from 'react';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';
import { Typography, Chip } from '@mui/material';
import styles from './styles';
import moment from 'moment';

const ViewUser = ({ classes, className, user }) => {
  const rootClassName = classNames(classes.root, className);
  
  if (!user) return null;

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
    <div className={rootClassName}>
      <Typography variant="h4" className={classes.title}>
        User Details
      </Typography>
      <div className={classes.fields}>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Name</Typography>
          <Typography variant="body1" className={classes.value}>{user.name}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Username</Typography>
          <Typography variant="body1" className={classes.value}>{user.username}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Email</Typography>
          <Typography variant="body1" className={classes.value}>{user.email}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Phone</Typography>
          <Typography variant="body1" className={classes.value}>{user.phone || 'N/A'}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Role</Typography>
          <Chip 
            label={getRoleLabel(user.role)} 
            color={getRoleColor(user.role)}
            size="small"
          />
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Registration Date</Typography>
          <Typography variant="body1" className={classes.value}>{moment(user.createdAt).format('DD/MM/YYYY')}</Typography>
        </div>
      </div>
    </div>
  );
};

export default withStyles(styles)(ViewUser);