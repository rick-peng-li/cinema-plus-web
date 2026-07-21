import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { withStyles } from '@mui/styles';
import { Grid } from '@mui/material';
import { AccountProfile, AccountDetails } from './components';
import { uploadImage } from '@/store/actions';

const styles = theme => ({
  root: {
    padding: theme.spacing(4)
  }
});

const Account = ({ classes }) => {
  const dispatch = useDispatch();
  const [image, setImage] = useState(null);
  
  const user = useSelector(state => state.authState?.user);

  return (
    <div className={classes.root}>
      <Grid container spacing={4}>
        <Grid item lg={4} md={6} xl={4} xs={12}>
          <AccountProfile
            file={image}
            user={user}
            onUpload={event => {
              const file = event.target.files[0];
              setImage(file);
            }}
          />
        </Grid>
        <Grid item lg={8} md={6} xl={8} xs={12}>
          <AccountDetails
            file={image}
            user={user}
            uploadImage={image => dispatch(uploadImage(image))}
          />
        </Grid>
      </Grid>
    </div>
  );
};

export default withStyles(styles)(Account);