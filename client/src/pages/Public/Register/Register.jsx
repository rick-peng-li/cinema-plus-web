import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { register } from '@/store/actions';
import { Link, useNavigate } from 'react-router-dom';
import { withStyles } from '@mui/styles';
import {
  Button,
  Checkbox,
  Grid,
  IconButton,
  TextField,
  Typography
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import styles from './styles';
import FileUpload from '@/components/FileUpload/FileUpload';

const Register = ({ classes }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(state => state.authState?.isAuthenticated);

  const [values, setValues] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    image: null,
    policy: false
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleBack = () => {
    navigate(-1);
  };

  const handleFieldChange = (field, value) => {
    setValues(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRegister = () => {
    dispatch(register(values));
  };

  const isValid = values.policy;

  return (
    <div className={classes.root}>
      <Grid className={classes.grid} container>
        <Grid className={classes.bgWrapper} item lg={5}>
          <div className={classes.bg} />
        </Grid>
        <Grid className={classes.content} item lg={7} xs={12}>
          <div className={classes.content}>
            <div className={classes.contentHeader}>
              <IconButton
                className={classes.backButton}
                onClick={handleBack}>
                <ArrowBackIcon />
              </IconButton>
            </div>
            <div className={classes.contentBody}>
              <form className={classes.form}>
                <Typography className={classes.title} variant="h2">
                  Create new account
                </Typography>
                <Typography className={classes.subtitle} variant="body1">
                  Use your email to create new account... it's free.
                </Typography>
                <div className={classes.fields}>
                  <TextField
                    className={classes.textField}
                    label="Full name"
                    name="name"
                    value={values.name}
                    onChange={event =>
                      handleFieldChange('name', event.target.value)
                    }
                    variant="outlined"
                  />
                  <TextField
                    className={classes.textField}
                    label="User name"
                    name="username"
                    value={values.username}
                    onChange={event =>
                      handleFieldChange('username', event.target.value)
                    }
                    variant="outlined"
                  />
                  <TextField
                    className={classes.textField}
                    label="Email address"
                    name="email"
                    value={values.email}
                    onChange={event =>
                      handleFieldChange('email', event.target.value)
                    }
                    variant="outlined"
                  />
                  <TextField
                    className={classes.textField}
                    label="Mobile Phone"
                    name="phone"
                    value={values.phone}
                    variant="outlined"
                    onChange={event =>
                      handleFieldChange('phone', event.target.value)
                    }
                  />
                  <TextField
                    className={classes.textField}
                    label="Password"
                    type="password"
                    value={values.password}
                    variant="outlined"
                    onChange={event =>
                      handleFieldChange('password', event.target.value)
                    }
                  />
                  <FileUpload
                    className={classes.upload}
                    file={values.image}
                    onUpload={event => {
                      const file = event.target.files[0];
                      handleFieldChange('image', file);
                    }}
                  />
                  <div className={classes.policy}>
                    <Checkbox
                      checked={values.policy}
                      className={classes.policyCheckbox}
                      color="primary"
                      name="policy"
                      onChange={() =>
                        handleFieldChange('policy', !values.policy)
                      }
                    />
                    <Typography
                      className={classes.policyText}
                      variant="body1">
                      I have read the &nbsp;
                      <Link className={classes.policyUrl} to="#">
                        Terms and Conditions
                      </Link>
                      .
                    </Typography>
                  </div>
                </div>

                <Button
                  className={classes.registerButton}
                  color="primary"
                  disabled={!isValid}
                  onClick={handleRegister}
                  size="large"
                  variant="contained">
                  Register now
                </Button>

                <Typography className={classes.login} variant="body1">
                  Have an account?{' '}
                  <Link className={classes.loginUrl} to="/login">
                    Login
                  </Link>
                </Typography>
              </form>
            </div>
          </div>
        </Grid>
      </Grid>
    </div>
  );
};

export default withStyles(styles)(Register);