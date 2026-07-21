import React from 'react';
import { makeStyles } from '@mui/styles';
import { Navbar, Footer } from './components';

const useStyles = makeStyles(theme => ({
  root: {
    backgroundColor: theme.palette.background.default,
    color: theme.palette.text.primary,
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column'
  },
  content: {
    flex: 1,
    paddingTop: theme.spacing(12)
  }
}));

function PublicLayout(props) {
  const classes = useStyles(props);
  const { children, withFooter = true } = props;
  return (
    <div className={classes.root}>
      <Navbar />
      <main className={classes.content}>{children}</main>
      {withFooter && <Footer />}
    </div>
  );
}

export default PublicLayout;