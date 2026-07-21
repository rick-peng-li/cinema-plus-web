import React, { useState } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';
import { Button } from '@mui/material';
import { SearchInput, ResponsiveDialog } from '@/components';
import styles from './styles';
import AddCinema from '@/pages/Admin/CinemaList/components/AddCinema/AddCinema';

const CinemaToolbar = ({ classes, className, search, onChangeSearch }) => {
  const [openAddDialog, setOpenAddDialog] = useState(false);

  const OpenAddDialog = () => {
    setOpenAddDialog(true);
  };

  const CloseAddDialog = () => {
    setOpenAddDialog(false);
  };

  const rootClassName = classNames(classes.root, className);

  return (
    <>
      <div className={rootClassName}>
        <div className={classes.row}>
          <SearchInput
            className={classes.searchInput}
            placeholder="Search cinema"
            value={search}
            onChange={onChangeSearch}
          />
          <Button
            onClick={OpenAddDialog}
            color="primary"
            size="small"
            variant="outlined">
            Add
          </Button>
        </div>
      </div>
      <ResponsiveDialog
        id="Add-cinema"
        open={openAddDialog}
        handleClose={CloseAddDialog}>
        <AddCinema />
      </ResponsiveDialog>
    </>
  );
};

CinemaToolbar.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(CinemaToolbar);