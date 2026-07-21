import React, { Fragment } from 'react';
import { useSelector } from 'react-redux';
import CustomizedSnackbar from '@/components/CustomizedSnackbar/';

const Alert = () => {
  const alerts = useSelector(state => state.alertState?.alerts || []);
  
  return (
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
};

export default Alert;