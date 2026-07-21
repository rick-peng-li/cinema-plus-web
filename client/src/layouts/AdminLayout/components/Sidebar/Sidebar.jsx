import React from 'react';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import {
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListSubheader
} from '@mui/material';
import { withStyles } from '@mui/styles';
import DashboardIcon from '@mui/icons-material/DashboardOutlined';
import PeopleIcon from '@mui/icons-material/PeopleOutlined';
import InfoIcon from '@mui/icons-material/InfoOutlined';
import AccountBoxIcon from '@mui/icons-material/AccountBoxOutlined';
import styles from './styles';

const Sidebar = ({ classes }) => {
  const user = useSelector(state => state.authState?.user);
  
  const renderNavItem = (icon, primary, to) => (
    <NavLink
      to={to}
      style={{ textDecoration: 'none', color: 'inherit', display: 'block', width: '100%' }}
    >
      {({ isActive }) => (
        <ListItem className={`${classes.listItem} ${isActive ? classes.activeListItem : ''}`}>
          <ListItemIcon className={classes.listItemIcon}>
            {icon}
          </ListItemIcon>
          <ListItemText
            classes={{ primary: classes.listItemText }}
            primary={primary}
          />
        </ListItem>
      )}
    </NavLink>
  );
  
  return (
    <section className={classes.root}>
      <List component="div" disablePadding>
        {renderNavItem(<DashboardIcon />, 'Dashboard', '/admin/dashboard')}
        {renderNavItem(<DashboardIcon />, 'Movies', '/admin/movies')}
        {renderNavItem(<DashboardIcon />, 'Cinemas', '/admin/cinemas')}
        {renderNavItem(<PeopleIcon />, 'Showtimes', '/admin/showtimes')}
        {renderNavItem(<PeopleIcon />, 'Reservations', '/admin/reservations')}
        {user && user.role === 'superadmin' && (
          renderNavItem(<PeopleIcon />, 'Users', '/admin/users')
        )}
        {renderNavItem(<AccountBoxIcon />, 'Account', '/admin/account')}
      </List>
      <Divider className={classes.listDivider} />
      <List
        component="div"
        disablePadding
        subheader={
          <ListSubheader className={classes.listSubheader}>
            Support
          </ListSubheader>
        }>
        <ListItem
          className={classes.listItem}
          component="a"
          href="http://georgesimos.com"
          target="_blank">
          <ListItemIcon className={classes.listItemIcon}>
            <InfoIcon />
          </ListItemIcon>
          <ListItemText
            classes={{ primary: classes.listItemText }}
            primary="Customer support"
          />
        </ListItem>
      </List>
    </section>
  );
};

export default withStyles(styles)(Sidebar);