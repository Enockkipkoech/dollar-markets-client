// src/theme.d.ts
import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    cardBg: {
      main: string;
    };
    cardBorder: {
      default: string;
    };
    inputBackground: {
      default: string;
    };
    textDisabled: {
      default: string;
    };
  }
  interface PaletteOptions {
    cardBg?: {
      main: string;
    };
    cardBorder?: {
      default: string;
    };
    inputBackground?: {
      default: string;
    };
    textDisabled?: {
      default: string;
    };
  }
}
