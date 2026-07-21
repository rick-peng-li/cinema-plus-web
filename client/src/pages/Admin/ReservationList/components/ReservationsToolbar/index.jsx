import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';

import { SearchInput, DisplayMode } from '@/components';
import styles from './styles';

const ReservationsToolbar = ({ classes, className, search, mode, onChangeSearch, onChangeMode }) => {
  const rootClassName = classNames(classes.root, className);

  return (
    <div className={rootClassName}>
      <div className={classes.row}>
        <SearchInput
          className={classes.searchInput}
          placeholder="Search reservation by Phone"
          value={search}
          onChange={onChangeSearch}
        />
        <DisplayMode mode={mode} onChange={onChangeMode} />
      </div>
    </div>
  );
};

ReservationsToolbar.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(ReservationsToolbar);