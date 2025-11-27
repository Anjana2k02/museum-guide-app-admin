import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#5D4037', // Dark brown
      light: '#8B6F47',
      dark: '#3E2723',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FFFFFF', // White
      light: '#FAFAFA',
      dark: '#F5F5F5',
      contrastText: '#5D4037',
    },
    background: {
      default: '#FAFAFA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#3E2723',
      secondary: '#5D4037',
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontWeight: 600,
      color: '#3E2723',
    },
    h2: {
      fontWeight: 600,
      color: '#3E2723',
    },
    h3: {
      fontWeight: 600,
      color: '#3E2723',
    },
    h4: {
      fontWeight: 600,
      color: '#5D4037',
    },
    h5: {
      fontWeight: 500,
      color: '#5D4037',
    },
    h6: {
      fontWeight: 500,
      color: '#5D4037',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(93, 64, 55, 0.1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#5D4037',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#3E2723',
          color: '#FFFFFF',
        },
      },
    },
  },
});

export default theme;
