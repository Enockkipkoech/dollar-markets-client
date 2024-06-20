import React, { createContext, useContext, useMemo, useState, ReactNode, FC } from 'react';
import { createTheme, ThemeProvider as MuiThemeProvider, Theme } from '@mui/material/styles';

interface ThemeContextType {
  toggleTheme: () => void;
  mode: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: FC<ThemeProviderProps> = ({ children }) => {
  const [mode, setMode] = useState<'light' | 'dark'>('dark');

  const toggleTheme = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  const theme: Theme = useMemo(() => createTheme({
    palette: {
      mode,
      ...(mode === 'light' ? {
        primary: {
          main: '#fffefe',
        },
        secondary: {
          main: '#D6FC3E',
        },
        success: {
          main: '#41BF6B',
        },
        background: {
          default: '#0E0E0E',
        },
        cardBg: {
          main: '#212126',
        },
        cardBorder: {
          default: '#26292B',
        },
        inputBackground: {
          default: '#131217',
        },
        textDisabled: {
          default: '#575A67',
        },
      } : {
        primary: {
          main: '#fffefe',
        },
        secondary: {
          main: '#D6FC3E',
        },
        success: {
          main: '#41BF6B',
        },
        background: {
          default: '#0E0E0E',
        },
        cardBg: {
          main: '#212126',
        },
        cardBorder: {
          default: '#26292B',
        },
        inputBackground: {
          default: '#131217',
        },
        textDisabled: {
          default: '#575A67',
        },
      }),
    },
  }), [mode]);

  return (
    <ThemeContext.Provider value={{ toggleTheme, mode }}>
      <MuiThemeProvider theme={theme}>
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
