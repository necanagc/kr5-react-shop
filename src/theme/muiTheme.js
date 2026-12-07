import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#402e47'
    },
    secondary: {
      main: '#736e1e'
    },
    success: {
      main: '#3d7048'
    },
    warning: {
      main: '#d97706'
    },
    error: {
      main: '#9b293b'
    },
    background: {
      default: '#f7f5f7',
      paper: '#ffffff'
    },
    text: {
      primary: '#2d2730',
      secondary: '#655e68'
    }
  },
  shape: {
    borderRadius: 10
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif'
  }
});
