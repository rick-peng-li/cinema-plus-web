// @ts-nocheck
import React, { Component } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StylesThemeProvider } from '@mui/styles';

//Redux
import { Provider } from 'react-redux';
import store from './store';
import { loadUser } from './store/actions';

import theme from './theme';
import { Alert } from './components';
import { pageCursors } from './utils';
import AppRoutes from './Routes';

import './assets/scss/index.scss';
import 'typeface-montserrat';
import { CssBaseline } from '@mui/material';

class App extends Component {
  componentDidMount() {
    store.dispatch(loadUser());
    pageCursors();
  }
  render() {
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
  }
}
export default App;
