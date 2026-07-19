import React, { Fragment } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import CustomizedSnackbar from '@/components/CustomizedSnackbar/';

const Alert = ({ alerts = [] }) => (
  <Fragment>
    {alerts.map((alert, index) => (
      <CustomizedSnackbar
        key={`custom-alert-${index}-${alert.id}`}
        isOpen={true}
        vertical="top"
        horizontal="right"
        variant={alert.alertType}
        message={alert.msg}
      />
    ))}
  </Fragment>
);

Alert.propTypes = {
  alerts: PropTypes.array.isRequired
};

const mapStateToProps = state => ({
  alerts: state.alertState.alerts
});
export default connect(mapStateToProps)(Alert);
