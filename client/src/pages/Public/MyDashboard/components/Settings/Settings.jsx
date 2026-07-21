import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { makeStyles } from '@mui/styles';
import {
  Typography,
  Paper,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Grid,
  Box,
  Divider,
  Alert
} from '@mui/material';
import { setAlert } from '@/store/actions';

const useStyles = makeStyles(theme => ({
  root: {
    padding: theme.spacing(4)
  },
  title: {
    marginBottom: theme.spacing(3),
    color: theme.palette?.text?.primary || '#1E293B'
  },
  paper: {
    padding: theme.spacing(4),
    marginBottom: theme.spacing(4)
  },
  sectionTitle: {
    marginBottom: theme.spacing(3),
    color: theme.palette?.text?.primary || '#1E293B'
  },
  field: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(3)
  },
  textField: {
    flex: 1,
    minWidth: '250px'
  },
  button: {
    marginTop: theme.spacing(3)
  },
  notificationItem: {
    padding: theme.spacing(2),
    borderBottom: `1px solid ${theme.palette?.border || '#DFE3E8'}`,
    '&:last-child': {
      borderBottom: 'none'
    }
  },
  notificationTitle: {
    color: theme.palette?.text?.primary || '#1E293B'
  },
  notificationDescription: {
    color: theme.palette?.text?.secondary || '#6B7280',
    fontSize: '0.875rem'
  },
  successAlert: {
    marginBottom: theme.spacing(3)
  },
  notificationFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: theme.spacing(3)
  },
  divider: {
    marginBottom: theme.spacing(3)
  },
  accountFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: theme.spacing(2)
  }
}));

export default function Settings() {
  const classes = useStyles();
  const dispatch = useDispatch();
  
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: false,
    promotionalEmails: true,
    pushNotifications: false
  });
  
  const [passwordChanged, setPasswordChanged] = useState(false);

  const handlePasswordChange = (field, value) => {
    setPasswordForm(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (field) => {
    setNotifications(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const onUpdatePassword = async () => {
    const { currentPassword, newPassword, confirmPassword } = passwordForm;
    
    if (!currentPassword || !newPassword || !confirmPassword) {
      dispatch(setAlert('Please fill all fields', 'error', 5000));
      return;
    }
    
    if (newPassword !== confirmPassword) {
      dispatch(setAlert('New passwords do not match', 'error', 5000));
      return;
    }
    
    if (newPassword.length < 6) {
      dispatch(setAlert('Password must be at least 6 characters', 'error', 5000));
      return;
    }

    try {
      const token = localStorage.getItem('jwtToken');
      const url = '/users/me/password';
      const response = await fetch(url, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      
      if (response.ok) {
        dispatch(setAlert('Password changed successfully', 'success', 5000));
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setPasswordChanged(true);
        setTimeout(() => setPasswordChanged(false), 3000);
      } else {
        const errorData = await response.json();
        dispatch(setAlert(errorData.error || 'Failed to change password', 'error', 5000));
      }
    } catch (error) {
      dispatch(setAlert(error.message, 'error', 5000));
    }
  };

  const onSaveNotifications = () => {
    dispatch(setAlert('Notification preferences saved', 'success', 5000));
  };

  return (
    <div className={classes.root}>
      <Typography variant="h4" className={classes.title}>
        Settings
      </Typography>

      <Paper className={classes.paper}>
        <Typography variant="h6" className={classes.sectionTitle}>
          Change Password
        </Typography>
        
        {passwordChanged && (
          <Alert severity="success" className={classes.successAlert}>
            Password changed successfully!
          </Alert>
        )}
        
        <form autoComplete="off" noValidate>
          <div className={classes.field}>
            <TextField
              className={classes.textField}
              label="Current Password"
              margin="dense"
              type="password"
              required
              value={passwordForm.currentPassword}
              variant="outlined"
              onChange={event => handlePasswordChange('currentPassword', event.target.value)}
            />
            <TextField
              className={classes.textField}
              label="New Password"
              margin="dense"
              type="password"
              required
              value={passwordForm.newPassword}
              variant="outlined"
              onChange={event => handlePasswordChange('newPassword', event.target.value)}
            />
            <TextField
              className={classes.textField}
              label="Confirm New Password"
              margin="dense"
              type="password"
              required
              value={passwordForm.confirmPassword}
              variant="outlined"
              onChange={event => handlePasswordChange('confirmPassword', event.target.value)}
            />
          </div>
        </form>
        <Button
          className={classes.button}
          color="primary"
          variant="contained"
          onClick={onUpdatePassword}>
          Update Password
        </Button>
      </Paper>

      <Paper className={classes.paper}>
        <Typography variant="h6" className={classes.sectionTitle}>
          Notification Preferences
        </Typography>
        
        <div className={classes.notificationItem}>
          <Grid container alignItems="center" justify="space-between">
            <div>
              <Typography className={classes.notificationTitle}>Email Notifications</Typography>
              <Typography className={classes.notificationDescription}>
                Receive updates and promotions via email
              </Typography>
            </div>
            <FormControlLabel
              control={
                <Switch
                  checked={notifications.emailNotifications}
                  onChange={() => handleNotificationChange('emailNotifications')}
                  color="primary"
                />
              }
              label=""
            />
          </Grid>
        </div>
        
        <div className={classes.notificationItem}>
          <Grid container alignItems="center" justify="space-between">
            <div>
              <Typography className={classes.notificationTitle}>SMS Notifications</Typography>
              <Typography className={classes.notificationDescription}>
                Receive booking reminders via SMS
              </Typography>
            </div>
            <FormControlLabel
              control={
                <Switch
                  checked={notifications.smsNotifications}
                  onChange={() => handleNotificationChange('smsNotifications')}
                  color="primary"
                />
              }
              label=""
            />
          </Grid>
        </div>
        
        <div className={classes.notificationItem}>
          <Grid container alignItems="center" justify="space-between">
            <div>
              <Typography className={classes.notificationTitle}>Promotional Emails</Typography>
              <Typography className={classes.notificationDescription}>
                Receive special offers and discounts
              </Typography>
            </div>
            <FormControlLabel
              control={
                <Switch
                  checked={notifications.promotionalEmails}
                  onChange={() => handleNotificationChange('promotionalEmails')}
                  color="primary"
                />
              }
              label=""
            />
          </Grid>
        </div>
        
        <div className={classes.notificationItem}>
          <Grid container alignItems="center" justify="space-between">
            <div>
              <Typography className={classes.notificationTitle}>Push Notifications</Typography>
              <Typography className={classes.notificationDescription}>
                Receive browser push notifications
              </Typography>
            </div>
            <FormControlLabel
              control={
                <Switch
                  checked={notifications.pushNotifications}
                  onChange={() => handleNotificationChange('pushNotifications')}
                  color="primary"
                />
              }
              label=""
            />
          </Grid>
        </div>
        
        <Box className={classes.notificationFooter}>
          <Button
            color="primary"
            variant="contained"
            onClick={onSaveNotifications}>
            Save Preferences
          </Button>
        </Box>
      </Paper>

      <Paper className={classes.paper}>
        <Typography variant="h6" className={classes.sectionTitle}>
          Account Settings
        </Typography>
        
        <Divider className={classes.divider} />
        
        <Box className={classes.accountFooter}>
          <Button color="secondary" variant="outlined">
            Download Data
          </Button>
          <Button color="error" variant="contained">
            Delete Account
          </Button>
        </Box>
      </Paper>
    </div>
  );
}