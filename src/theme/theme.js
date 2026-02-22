import { createTheme } from '@mui/material/styles';

// Single primary color theme - Deep Orange (food/restaurant vibe)
const theme = createTheme({
  palette: {
    primary: {
      main: '#D84315',       // Deep Orange-Red - main brand color
      light: '#FF7043',
      dark: '#BF360C',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#FFF8E1',       // Warm cream - complement
      light: '#FFFDE7',
      dark: '#F9A825',
      contrastText: '#212121',
    },
    background: {
      default: '#FAFAFA',
      paper: '#ffffff',
    },
    text: {
      primary: '#212121',
      secondary: '#757575',
    },
    success: { main: '#388E3C' },
    error:   { main: '#D32F2F' },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 4px 12px rgba(216,67,21,0.3)' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.15)' },
          transition: 'box-shadow 0.3s ease',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: { '& .MuiOutlinedInput-root': { borderRadius: 10 } },
      },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 8 } },
    },
  },
});

export default theme;
