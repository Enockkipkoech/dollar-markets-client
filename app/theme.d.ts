// src/theme.d.ts
import "@mui/material/styles";

declare module "@mui/material/styles" {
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
    growMoneyBg: {
      default: string;
    };
    growMoneyBorder: {
      default: string;
    };
    danger: {
      main: string;
    };
    subTextColor: {
      default: string;
    };
    inputFieldBackground: {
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
    growMoneyBg: {
      default: string;
    };
    growMoneyBorder: {
      default: string;
    };
    danger: {
      main: string;
    };
    subTextColor: {
      default: string;
    };
    inputFieldBackground: {
      default: string;
    };
  }
}
