import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { makeStyles } from '@mui/styles';
import { Avatar, Typography, Button, TextField, Grid, Box, Paper } from '@mui/material';
import { setAlert } from '@/store/actions';
import moment from 'moment';

const useStyles = makeStyles(theme => ({
  root: {
    padding: theme.spacing(4)
  },
  paper: {
    padding: theme.spacing(4),
    marginBottom: theme.spacing(4)
  },
  avatar: {
    width: theme.spacing(20),
    height: theme.spacing(20),
    margin: theme.spacing(2)
  },
  info: {
    textAlign: 'center',
    padding: theme.spacing(2)
  },
  name: {
    fontSize: '1.5rem',
    fontWeight: 600,
    color: theme.palette?.text?.primary || '#1E293B'
  },
  emailText: {
    color: theme.palette?.text?.secondary || '#6B7280'
  },
  dateText: {
    color: theme.palette?.text?.secondary || '#6B7280',
    fontSize: '0.875rem'
  },
  input: {
    display: 'none'
  },
  uploadButton: {
    marginTop: theme.spacing(2)
  },
  field: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(3)
  },
  textField: {
    flex: 1,
    minWidth: '200px'
  },
  portletFooter: {
    padding: theme.spacing(2),
    display: 'flex',
    justifyContent: 'flex-end'
  },
  title: {
    marginBottom: theme.spacing(3),
    color: theme.palette?.text?.primary || '#1E293B'
  },
  sectionTitle: {
    marginBottom: theme.spacing(3),
    color: theme.palette?.text?.primary || '#1E293B'
  }
}));

export default function Profile() {
  const classes = useStyles();
  const dispatch = useDispatch();
  const user = useSelector(state => state.authState?.user);
  
  const [file, setFile] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  useEffect(() => {
    if (user) {
      const { name, email, phone } = user;
      setFormState({ name, email, phone, password: '' });
    }
  }, [user]);

  const handleFieldChange = (field, value) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  const onUpdateUser = async () => {
    try {
      const { name, email, phone, password } = formState;
      const token = localStorage.getItem('jwtToken');
      let body = { name, email, phone };
      if (password) body = { ...body, password };
      const url = '/users/me';
      const response = await fetch(url, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });
      if (response.ok) {
        dispatch(setAlert('Profile updated successfully', 'success', 5000));
        setFormState(prev => ({ ...prev, password: '' }));
      } else {
        dispatch(setAlert('Failed to update profile', 'error', 5000));
      }
    } catch (error) {
      dispatch(setAlert(error.message, 'error', 5000));
    }
  };

  if (!user) return null;

  return (
    <div className={classes.root}>
      <Typography variant="h4" className={classes.title}>
        Personal Information
      </Typography>
      
      <Paper className={classes.paper}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4} style={{ textAlign: 'center' }}>
            <Avatar
              className={classes.avatar}
              src={user.imageurl ? user.imageurl : '/images/avatars/avatar.png'}
            />
            <div className={classes.info}>
              <Typography className={classes.name}>{user.name}</Typography>
              <Typography className={classes.emailText}>{user.email}</Typography>
              <Typography className={classes.dateText}>
                Join at: {moment(user.createdAt).format('DD/MM/YYYY')}
              </Typography>
            </div>
            <input
              accept="image/*"
              className={classes.input}
              id="icon-button-file"
              type="file"
              onChange={event => setFile(event.target.files[0])}
            />
            <label htmlFor="icon-button-file">
              <Button
                className={classes.uploadButton}
                component="span"
                color="primary"
                variant="text">
                Upload picture
              </Button>
            </label>
            {file && <Typography variant="body2">{file.name}</Typography>}
          </Grid>
          
          <Grid item xs={12} md={8}>
            <Typography variant="h6" className={classes.sectionTitle}>
              Edit Profile
            </Typography>
            <form autoComplete="off" noValidate>
              <div className={classes.field}>
                <TextField
                  className={classes.textField}
                  label="Full Name"
                  margin="dense"
                  required
                  value={formState.name}
                  variant="outlined"
                  onChange={event => handleFieldChange('name', event.target.value)}
                />
                <TextField
                  className={classes.textField}
                  label="Email Address"
                  margin="dense"
                  required
                  value={formState.email}
                  variant="outlined"
                  onChange={event => handleFieldChange('email', event.target.value)}
                />
              </div>
              <div className={classes.field}>
                <TextField
                  className={classes.textField}
                  label="Phone Number"
                  margin="dense"
                  type="tel"
                  value={formState.phone}
                  variant="outlined"
                  onChange={event => handleFieldChange('phone', event.target.value)}
                />
                <TextField
                  className={classes.textField}
                  label="New Password (leave empty to keep current)"
                  margin="dense"
                  type="password"
                  value={formState.password}
                  variant="outlined"
                  onChange={event => handleFieldChange('password', event.target.value)}
                />
              </div>
            </form>
            <Box className={classes.portletFooter}>
              <Button
                color="primary"
                variant="contained"
                onClick={onUpdateUser}>
                Save Changes
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </div>
  );
}