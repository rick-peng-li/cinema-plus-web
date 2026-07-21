import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { logout } from '@/store/actions';
import classnames from 'classnames';
import { Typography, List, ListItem } from '@mui/material';
import { withStyles } from '@mui/styles';

import styles from './styles';
import UserPopover from './components/UserPopover/UserPopover';

const Navbar = ({ classes }) => {
  const dispatch = useDispatch();
  const [showMenu, setShowMenu] = useState(false);
  const [scrollPos, setScrollPos] = useState(window.pageYOffset);
  
  const isAuth = useSelector(state => state.authState?.isAuthenticated);
  const user = useSelector(state => state.authState?.user);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPos(window.pageYOffset);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <nav
        className={classnames({
          [classes.navbar]: true,
          [classes.navbarColor]: scrollPos > 30
        })}>
        <Link className={classes.logoLink} to="/">
          <Typography className={classes.logo} variant="h2">
            Cinema +
          </Typography>
        </Link>
        <div className={classes.navLinks}>
          <Link className={classes.navLink} to="/">
            Home
          </Link>
          <Link className={classes.navLink} to="/movie/category/nowShowing">
            Now Showing
          </Link>
          <Link className={classes.navLink} to="/movie/category/comingSoon">
            Coming Soon
          </Link>
          <Link className={classes.navLink} to="/cinemas">
            Cinemas
          </Link>
        </div>

        <div className={classes.navAccount}>
          <UserPopover logout={() => dispatch(logout())}>
            <List component="nav">
              {user && user.role === 'guest' && (
                <ListItem>
                  <Link className={classes.navLink} to="/mydashboard">
                    My Account
                  </Link>
                </ListItem>
              )}
              {user && user.role !== 'guest' && (
                <ListItem>
                  <Link className={classes.navLink} to="/admin/dashboard">
                    Admin Dashboard
                  </Link>
                </ListItem>
              )}
              {user && user.role !== 'guest' && (
                <ListItem>
                  <Link className={classes.navLink} to="/mydashboard">
                    My Account
                  </Link>
                </ListItem>
              )}

              {isAuth ? (
                <ListItem>
                  <Link className={classes.navLink} onClick={() => dispatch(logout())} to="/">
                    Logout
                  </Link>
                </ListItem>
              ) : (
                <ListItem>
                  <Link className={classes.navLink} to="/login">
                    Login
                  </Link>
                </ListItem>
              )}
            </List>
          </UserPopover>
        </div>

        <div className={classes.navMobile}>
          <div
            className={classes.navIcon}
            onClick={() => setShowMenu(prev => !prev)}>
            <div
              className={classnames(
                classes.navIconLine,
                classes.navIconLine__left
              )}
            />
            <div className={classes.navIconLine} />
            <div
              className={classnames(
                classes.navIconLine,
                classes.navIconLine__right
              )}
            />
          </div>
        </div>
      </nav>
      <div
        className={classnames({
          [classes.navActive]: showMenu,
          [classes.nav]: true
        })}>
        <div className={classes.navContent}>
          <div className={classes.currentPageShadow}>Movies</div>
          <ul
            className={classes.innerNav}
            onClick={() => setShowMenu(prev => !prev)}>
            <li className={classes.innerNavListItem}>
              <Link className={classes.innerNavLink} to="/">
                Home
              </Link>
            </li>
            <li className={classes.innerNavListItem}>
              <Link
                className={classes.innerNavLink}
                to="/movie/category/nowShowing">
                Now Showing
              </Link>
            </li>
            <li className={classes.innerNavListItem}>
              <Link
                className={classes.innerNavLink}
                to="/movie/category/comingSoon">
                Coming Soon
              </Link>
            </li>
            <li className={classes.innerNavListItem}>
              <Link className={classes.innerNavLink} to="/cinemas">
                Cinemas
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default withStyles(styles)(Navbar);