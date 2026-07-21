import React, { useState, useEffect } from 'react';
import classNames from 'classnames';
import { useDispatch } from 'react-redux';
import { Typography } from '@mui/material';
import { withStyles } from '@mui/styles';
import { Button, TextField, MenuItem } from '@mui/material';
import styles from './styles';
import { addUser, updateUser } from '@/store/actions';

const AddUser = ({ classes, className, selectedUser }) => {
  const dispatch = useDispatch();
  
  const [formState, setFormState] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    role: '',
    phone: ''
  });

  useEffect(() => {
    if (selectedUser) {
      const {
        name,
        username,
        email,
        password,
        role,
        phone
      } = selectedUser;
      setFormState({
        name,
        username,
        email,
        password,
        role,
        phone
      });
    }
  }, [selectedUser]);

  const handleFieldChange = (field, value) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  const onAddUser = () => {
    const user = { ...formState };
    dispatch(addUser(user));
  };

  const onUpdateUser = () => {
    const user = { ...formState };
    dispatch(updateUser(user, selectedUser._id));
  };

  const rootClassName = classNames(classes.root, className);
  const title = selectedUser ? 'Edit User' : 'Add User';
  const submitButton = selectedUser ? 'Update User' : 'Add User';
  const submitAction = selectedUser ? onUpdateUser : onAddUser;

  return (
    <div className={rootClassName}>
      <Typography variant="h4" className={classes.title}>
        {title}
      </Typography>
      <form autoComplete="off" noValidate>
        <div className={classes.field}>
          <TextField
            fullWidth
            className={classes.textField}
            helperText="Please specify the Full Name"
            label="Full Name"
            margin="dense"
            required
            value={formState.name}
            variant="outlined"
            onChange={event =>
              handleFieldChange('name', event.target.value)
            }
          />
          <TextField
            fullWidth
            className={classes.textField}
            label="Username"
            margin="dense"
            required
            value={formState.username}
            variant="outlined"
            onChange={event =>
              handleFieldChange('username', event.target.value)
            }
          />
        </div>
        <div className={classes.field}>
          <TextField
            fullWidth
            className={classes.textField}
            label="Email"
            margin="dense"
            required
            value={formState.email}
            variant="outlined"
            onChange={event =>
              handleFieldChange('email', event.target.value)
            }
          />
          <TextField
            fullWidth
            className={classes.textField}
            label="Password"
            margin="dense"
            required
            value={formState.password}
            variant="outlined"
            onChange={event =>
              handleFieldChange('password', event.target.value)
            }
          />
        </div>
        <div className={classes.field}>
          <TextField
            fullWidth
            className={classes.textField}
            label="Phone"
            margin="dense"
            required
            value={formState.phone}
            variant="outlined"
            onChange={event =>
              handleFieldChange('phone', event.target.value)
            }
          />
          <TextField
            fullWidth
            select
            className={classes.textField}
            helperText="Select user role"
            label="Role"
            margin="dense"
            required
            value={formState.role}
            variant="outlined"
            onChange={event =>
              handleFieldChange('role', event.target.value)
            }>
            {['superadmin', 'admin', 'user'].map(role => (
              <MenuItem key={`role-${role}`} value={role}>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </MenuItem>
            ))}
          </TextField>
        </div>
      </form>

      <Button
        className={classes.buttonFooter}
        color="primary"
        variant="contained"
        onClick={submitAction}>
        {submitButton}
      </Button>
    </div>
  );
};

export default withStyles(styles)(AddUser);