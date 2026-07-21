import React, { useState } from 'react';
import { withStyles } from '@mui/styles';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { Drawer } from '@mui/material';
import { Footer, Sidebar, Topbar } from './components';

import styles from './styles';

const AdminLayout = ({ title = '', children = null, classes }) => {
  const [isOpen, setIsOpen] = useState(true);

  const handleToggleOpen = () => {
    setIsOpen(prev => !prev);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Topbar
        title={title}
        ToolbarClasses={classes.topbar}
        isSidebarOpen={isOpen}
        onToggleSidebar={handleToggleOpen}
      />
      <Drawer
        anchor="left"
        classes={{ paper: classes.drawerPaper }}
        open={isOpen}
        onClose={handleClose}
        variant="persistent">
        <Sidebar className={classes.sidebar} />
      </Drawer>
      <main
        className={classnames({
          [classes.contentShift]: isOpen,
          [classes.content]: true
        })}>
        {children}
        <Footer />
      </main>
    </>
  );
};

AdminLayout.propTypes = {
  children: PropTypes.node,
  title: PropTypes.string,
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(AdminLayout);