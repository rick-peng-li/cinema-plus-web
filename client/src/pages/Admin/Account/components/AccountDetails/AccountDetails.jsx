import React, { useState, useEffect } from 'react';
import classNames from 'classnames';
import PropTypes from 'prop-types';
import { withStyles } from '@mui/styles';
import { Button, TextField } from '@mui/material';
import {
  Portlet,
  PortletHeader,
  PortletLabel,
  PortletContent,
  PortletFooter
} from '@/components';

import styles from './styles';

const AccountDetails = ({ classes, className, user, file, uploadImage }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  useEffect(() => {
    const { name, email, phone } = user;
    setFormState({ name, email, phone, password: '' });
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
        const userData = await response.json();
        if (file) uploadImage(userData._id, file);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const rootClassName = classNames(classes.root, className);

  return (
    <Portlet className={rootClassName}>
      <PortletHeader>
        <PortletLabel
          subtitle="The information can be edited"
          title="Profile"
        />
      </PortletHeader>
      <PortletContent noPadding>
        <form autoComplete="off" noValidate>
          <div className={classes.field}>
            <TextField
              className={classes.textField}
              helperText="Please specify the first name"
              label="FUll Name"
              margin="dense"
              required
              value={formState.name}
              variant="outlined"
              onChange={event =>
                handleFieldChange('name', event.target.value)
              }
            />
            <TextField
              className={classes.textField}
              label="Email Address"
              margin="dense"
              required
              value={formState.email}
              variant="outlined"
              onChange={event =>
                handleFieldChange('email', event.target.value)
              }
            />
          </div>
          <div className={classes.field}>
            <TextField
              className={classes.textField}
              label="Phone Number"
              margin="dense"
              type="number"
              value={formState.phone}
              variant="outlined"
              onChange={event =>
                handleFieldChange('phone', event.target.value)
              }
            />
            <TextField
              className={classes.textField}
              label="Password"
              margin="dense"
              type="password"
              value={formState.password}
              variant="outlined"
              onChange={event =>
                handleFieldChange('password', event.target.value)
              }
            />
          </div>
        </form>
      </PortletContent>
      <PortletFooter className={classes.portletFooter}>
        <Button
          color="primary"
          variant="contained"
          onClick={onUpdateUser}>
          Save details
        </Button>
      </PortletFooter>
    </Portlet>
  );
};

AccountDetails.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.object.isRequired,
  user: PropTypes.object.isRequired,
  file: PropTypes.object,
  uploadImage: PropTypes.func
};

export default withStyles(styles)(AccountDetails);