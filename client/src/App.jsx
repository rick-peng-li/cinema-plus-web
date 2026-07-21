// @ts-nocheck
import React, { useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StylesThemeProvider } from '@mui/styles';

import { Provider } from 'react-redux';
import store from './store';
import { loadUser } from './store/actions';

import theme from './theme';
import { Alert } from './components';
import { pageCursors } from './utils';
import AppRoutes from './router';

import './assets/scss/index.scss';
import 'typeface-montserrat';
import { CssBaseline } from '@mui/material';

const App = () => {
  useEffect(() => {
    store.dispatch(loadUser());
    pageCursors();
  }, []);

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <StylesThemeProvider theme={theme}>
          <CssBaseline />
          <Alert />
          <AppRoutes />
          <div className="cursor" id="cursor" />
          <div className="cursor2" id="cursor2" />
          <div className="cursor3" id="cursor3" />
        </StylesThemeProvider>
      </ThemeProvider>
    </Provider>
  );
};

export default App;