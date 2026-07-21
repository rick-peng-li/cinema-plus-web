import React from 'react';
import { useDispatch } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { logout } from '@/store/actions';
import { withStyles } from '@mui/styles';
import { Badge, Toolbar, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import NotificationsIcon from '@mui/icons-material/NotificationsOutlined';
import InputIcon from '@mui/icons-material/Input';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';

import styles from './styles';

const Topbar = ({
  classes,
  ToolbarClasses = '',
  children = null,
  isSidebarOpen = false,
  onToggleSidebar = () => {}
}) => {
  const dispatch = useDispatch();
  
  const handleSignOut = () => {
    dispatch(logout());
  };

  return (
    <div className={`${classes.root} , ${ToolbarClasses}`}>
      <Toolbar className={classes.toolbar}>
        <div className={`${classes.brandWrapper} ${!isSidebarOpen ? classes.brandWrapperCollapsed : ''}`}>
          <PlayCircleIcon className={`${classes.logoIcon} ${!isSidebarOpen ? classes.logoIconHidden : ''}`} />
          <div className={`${classes.logo} ${!isSidebarOpen ? classes.logoHidden : ''}`}>Cinema +</div>
          <IconButton
            className={classes.menuButton}
            aria-label="Menu"
            onClick={onToggleSidebar}>
            {isSidebarOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </div>

        <NavLink className={classes.title} to="/">
          Cinema App
        </NavLink>

        <IconButton
          className={classes.notificationsButton}
          onClick={() => console.log('Notification')}>
          <Badge badgeContent={4} color="primary" variant="dot">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <IconButton
          className={classes.signOutButton}
          onClick={handleSignOut}>
          <InputIcon />
        </IconButton>
      </Toolbar>
      {children}
    </div>
  );
};



export default withStyles(styles)(Topbar);