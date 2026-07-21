import React from 'react';
import PropTypes from 'prop-types';
import Snackbar from '@mui/material/Snackbar';
import SnackbarContentWrapper from '@/components/SnackbarContentWrapper';

const NoTransition = React.forwardRef((props, ref) => {
  const { children } = props;
  return React.cloneElement(children, { ref });
});

const CustomizedSnackbar = props => {
  const { isOpen, vertical, horizontal, variant, message } = props;

  return (
    <Snackbar
      anchorOrigin={{
        vertical,
        horizontal
      }}
      open={isOpen}
      TransitionComponent={NoTransition}>
      <SnackbarContentWrapper
        style={{ color: '#fff' }}
        variant={variant}
        message={message}
      />
    </Snackbar>
  );
};

CustomizedSnackbar.propTypes = {
  isOpen: PropTypes.bool,
  vertical: PropTypes.string,
  horizontal: PropTypes.string,
  variant: PropTypes.oneOf(['success', 'warning', 'error', 'info']).isRequired,
  message: PropTypes.string
};
export default CustomizedSnackbar;
